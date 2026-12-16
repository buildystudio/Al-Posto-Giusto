'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { motion, useReducedMotion } from 'motion/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { SUPPORTED_LANGUAGES, useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import { ReservationModal } from '@/components/common/ReservationModal';

const OBSERVED_SECTION_IDS = [
  'story',
  'menu',
  'gallery',
  'press',
  'visit',
] as const;

interface NavbarProps {
  homeHrefPrefix?: string;
}

export function Navbar({ homeHrefPrefix = '' }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 240) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (homeHrefPrefix) return;

    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [homeHrefPrefix]);

  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileOpen, lenis]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = useMemo(
    () => [
      { id: 'story', href: `${homeHrefPrefix}#story`, label: t(SITE_COPY.nav.story) },
      { id: 'menu', href: `${homeHrefPrefix}#menu`, label: t(SITE_COPY.nav.menu) },
      { id: 'gallery', href: `${homeHrefPrefix}#gallery`, label: t(SITE_COPY.nav.gallery) },
      { id: 'press', href: `${homeHrefPrefix}#press`, label: t(SITE_COPY.nav.press) },
      { id: 'visit', href: `${homeHrefPrefix}#visit`, label: t(SITE_COPY.nav.visit) },
    ],
    [homeHrefPrefix, t]
  );

  function handleNavLinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    setMobileOpen(false);
    if (!homeHrefPrefix && href.startsWith('#') && lenis) {
      e.preventDefault();
      lenis.scrollTo(href, { offset: -64, duration: 1.05 });
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-sand/10 bg-charcoal/86 backdrop-blur-xl'
          : 'bg-gradient-to-b from-charcoal/65 via-charcoal/25 to-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-sm bg-sand px-4 py-2 text-sm font-medium text-charcoal shadow-md focus-visible:outline-2 focus-visible:outline-bordeaux"
      >
        {t(SITE_COPY.nav.skipToContent)}
      </a>

      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
        <Link
          href={homeHrefPrefix || '#top'}
          onClick={(e) => {
            if (!homeHrefPrefix && lenis) {
              e.preventDefault();
              lenis.scrollTo('#top', { duration: 1.0 });
            }
          }}
          className="group flex items-center gap-3 py-1 leading-none shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-sand-elevated ring-1 ring-rattan/50 shadow-sm sm:h-11 sm:w-11">
            <StaticImage
              src="/images/logo"
              alt="Al Posto Giusto Lisboa"
              fill
              priority
              showBlur={false}
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-[0.07em] text-sand uppercase sm:text-lg">
              AL POSTO GIUSTO
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.18em] text-rattan uppercase">
              {RESTAURANT_INFO.city} · Marina Parque das Nações
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 text-sm font-medium text-sand/85 lg:flex xl:gap-5"
        >
          {navItems.map((item) => {
            const isActive = !homeHrefPrefix && activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavLinkClick(e, item.href)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan ${
                  isActive ? 'text-sand' : 'text-sand/85 hover:text-sand'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.05 }
                        : { type: 'spring', stiffness: 420, damping: 36 }
                    }
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-rattan"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden items-center gap-1 md:inline-flex"
          >
            {SUPPORTED_LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                aria-pressed={lang === item.code}
                className={`press-scale px-1 py-1 text-[11px] font-medium tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                  lang === item.code
                    ? 'text-rattan underline decoration-rattan underline-offset-4'
                    : 'text-sand/55 hover:text-sand'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReserveOpen(true)}
            data-webmcp-tool="open_table_reservation"
            data-webmcp-action="open_reservation_modal_header"
            data-webmcp-intent="conversion"
            className="press-scale hidden min-h-9 items-center justify-center rounded-full bg-bordeaux px-5 py-2 text-[11px] font-medium tracking-[0.1em] text-sand uppercase whitespace-nowrap shrink-0 hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan sm:inline-flex"
          >
            {t(SITE_COPY.nav.reserve)}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t(SITE_COPY.nav.closeMenu) : t(SITE_COPY.nav.openMenu)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="press-scale inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-sand hover:bg-sand/10 focus-visible:outline-2 focus-visible:outline-rattan lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent=""
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-rattan/20 bg-charcoal px-6 py-5 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavLinkClick(e, item.href)}
                className="min-h-11 flex items-center py-2 text-base font-medium text-sand/90 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-rattan/15 pt-5">
            <div
              role="group"
              aria-label="Mobile language switch"
              className="inline-flex flex-wrap rounded-sm border border-rattan/25 p-0.5"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  aria-pressed={lang === item.code}
                  className={`press-scale min-h-9 px-2.5 py-1.5 text-xs font-medium ${
                    lang === item.code ? 'bg-sand text-charcoal' : 'text-sand/80 hover:text-sand'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setReserveOpen(true);
              }}
              className="press-scale inline-flex min-h-11 items-center justify-center rounded-full bg-bordeaux px-6 py-2.5 text-xs font-medium tracking-[0.1em] text-sand uppercase whitespace-nowrap hover:bg-bordeaux-dark"
            >
              {t(SITE_COPY.nav.reserve)}
            </button>
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[2px] w-full bg-rattan/85"
      />

      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </header>
  );
}
