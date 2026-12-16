'use client';

import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Expand, Search, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import {
  MENU_TABS,
  MenuItem,
  MenuTabId,
  SITE_COPY,
} from '@/lib/menu-data';
import {
  countTabItems,
  filterMenuCategories,
  findMatchesInOtherTabs,
} from '@/lib/whatsapp';
import { SUPPORTED_LANGUAGES, useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import {
  MaskTextReveal,
  MotionReveal,
  ScrollHairline,
} from '@/components/common/MotionPrimitives';
import {
  LightboxSlide,
  PhotoLightbox,
} from '@/components/common/PhotoLightbox';

export function InteractiveMenu() {
  const { lang, setLang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<MenuTabId>('pizze');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(960);
  const pointerY = useMotionValue(360);
  const springX = useSpring(pointerX, { stiffness: 280, damping: 28, mass: 0.35 });
  const springY = useSpring(pointerY, { stiffness: 280, damping: 28, mass: 0.35 });
  const velX = useVelocity(springX);
  const plateRotate = useTransform(velX, [-1200, 0, 1200], [-8, 0, 8], {
    clamp: true,
  });
  const plateFollowTransform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0) rotate(${plateRotate}deg)`;

  function updateCursorPreviewPosition(clientX: number, clientY: number) {
    if (shouldReduceMotion) return;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const cardWidth = 260;
    const cardHeight = 250;
    const targetX =
      clientX + 26 + cardWidth > vw
        ? Math.max(16, clientX - cardWidth - 22)
        : clientX + 24;
    const targetY = Math.max(88, Math.min(clientY - 84, vh - cardHeight - 24));
    pointerX.set(targetX);
    pointerY.set(targetY);
  }

  const currentTabConfig = useMemo(
    () => MENU_TABS.find((tItem) => tItem.id === activeTab) ?? MENU_TABS[0],
    [activeTab]
  );

  const filteredCategories = useMemo(
    () => filterMenuCategories(activeTab, searchQuery, lang),
    [activeTab, searchQuery, lang]
  );

  const visibleItemCount = useMemo(
    () => countTabItems(filteredCategories),
    [filteredCategories]
  );

  const otherTabMatches = useMemo(() => {
    if (filteredCategories.length > 0 || !searchQuery.trim()) return [];
    return findMatchesInOtherTabs(activeTab, searchQuery, lang);
  }, [activeTab, filteredCategories.length, lang, searchQuery]);

  const photoItems = useMemo(
    () =>
      filteredCategories.flatMap((cat) =>
        cat.items.filter((item): item is MenuItem & { imageSrc: string } =>
          Boolean(item.imageSrc)
        )
      ),
    [filteredCategories]
  );

  const photoSlides: LightboxSlide[] = useMemo(
    () =>
      photoItems.map((item) => ({
        id: item.id,
        src: item.imageSrc,
        title: `${t(item.name)} · ${item.price}`,
        caption: item.description ? t(item.description) : undefined,
        alt: t(item.name),
        meta: t(currentTabConfig.label),
      })),
    [photoItems, currentTabConfig.label, t]
  );

  function openDishPhoto(itemId: string) {
    const idx = photoItems.findIndex((entry) => entry.id === itemId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }

  function selectTab(nextTabId: MenuTabId, focusIndex?: number) {
    setActiveTab(nextTabId);
    setHoveredItem(null);
    setLightboxIndex(null);
    if (typeof focusIndex === 'number') {
      const btn = tabRefs.current[focusIndex];
      btn?.focus();
      btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    const count = MENU_TABS.length;
    let nextIdx: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % count;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(MENU_TABS[nextIdx].id, nextIdx);
    }
  }

  const languageHeading: Record<string, string> = {
    pt: 'Idioma da Carta',
    en: 'Menu Language',
    it: 'Lingua del Menù',
    fr: 'Langue de la Carte',
    es: 'Idioma de la Carta',
    de: 'Sprache der Karte',
  };

  return (
    <section
      id="menu"
      className="paper-grain scroll-mt-16 relative border-b border-charcoal/10 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.14em] text-bordeaux uppercase">
                  {t(SITE_COPY.menu.kicker)}
                </span>
              </div>

              <MaskTextReveal>
                <h2
                  className="mt-4 font-serif text-3xl font-medium leading-[1.08] tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t(SITE_COPY.menu.title)}
                </h2>
              </MaskTextReveal>

              <p
                className="mt-3 text-base leading-relaxed text-ink-muted"
                style={{ textWrap: 'pretty' }}
              >
                {t(SITE_COPY.menu.subtitle)}
              </p>
            </div>

            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <span className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                {languageHeading[lang] ?? 'Menu Language'}
              </span>
              <div
                role="group"
                aria-label="Menu language switcher"
                className="inline-flex items-center gap-2"
              >
                {SUPPORTED_LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-pressed={lang === item.code}
                    className={`press-scale min-h-9 px-1.5 py-1 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                      lang === item.code
                        ? 'text-bordeaux underline decoration-bordeaux underline-offset-4'
                        : 'text-ink-muted hover:text-charcoal'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Fine-Dining Hairline Tabs + Minimal Borderless Search */}
        <div className="mt-10 flex flex-col gap-4 border-b border-charcoal/15 pb-1 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu sections"
            className="no-scrollbar flex snap-x snap-proximity items-center gap-6 overflow-x-auto pb-1 lg:pb-0"
          >
            {MENU_TABS.map((tab, idx) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => {
                    setActiveTab(tab.id);
                    tabRefs.current[idx]?.scrollIntoView({
                      block: 'nearest',
                      inline: 'nearest',
                    });
                  }}
                  className={`press-scale relative min-h-11 snap-start py-2.5 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux ${
                    isSelected
                      ? 'font-semibold text-charcoal'
                      : 'font-normal text-ink-muted hover:text-charcoal'
                  }`}
                >
                  <span>{t(tab.label)}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="active-menu-tab-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.05 }
                          : { type: 'spring', stiffness: 420, damping: 36 }
                      }
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-bordeaux"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <search className="relative mb-2 w-full shrink-0 lg:mb-1.5 lg:w-72">
            <label htmlFor="menu-search" className="visually-hidden">
              {t(SITE_COPY.menu.searchPlaceholder)}
            </label>
            <Search
              className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(SITE_COPY.menu.searchPlaceholder)}
              enterKeyHint="search"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              data-webmcp-tool="search_digital_menu"
              data-webmcp-param="query"
              data-webmcp-desc="Filter menu dishes, cocktails, wines, teas, and spirits"
              aria-label={t(SITE_COPY.menu.searchPlaceholder)}
              className="min-h-10 w-full rounded-none border-b border-charcoal/25 bg-transparent py-1.5 pl-6 pr-8 text-sm text-charcoal placeholder:text-ink-muted/75 focus:border-bordeaux focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t(SITE_COPY.menu.clearSearch)}
                className="press-scale absolute right-0 top-1/2 inline-flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center text-ink-muted hover:text-charcoal focus-visible:outline-2 focus-visible:outline-bordeaux"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </search>
        </div>

        {/* Active Tab Panel rendered inside Warmwhite Editorial Cards */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentTabConfig.id}
            id={`panel-${currentTabConfig.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${currentTabConfig.id}`}
            tabIndex={0}
            initial={
              shouldReduceMotion
                ? { opacity: 0.01 }
                : { opacity: 0.01, transform: 'translate3d(0, 8px, 0)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: 'translate3d(0, 0, 0)' }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translate3d(0, -6px, 0)' }
            }
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mt-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {t(currentTabConfig.intro)}
              </p>
              <span
                aria-live="polite"
                className="text-xs font-medium tabular-nums text-brass-ink"
              >
                {visibleItemCount} {t(SITE_COPY.menu.allItemsCount)}
              </span>
            </div>

            {currentTabConfig.callout && (
              <div className="mt-6 flex items-start gap-3 rounded-sm bg-charcoal px-5 py-4 text-sm text-sand shadow-xs">
                <UtensilsCrossed
                  className="mt-0.5 h-4 w-4 shrink-0 text-rattan"
                  aria-hidden="true"
                />
                <p className="leading-relaxed text-sand/90">
                  {t(currentTabConfig.callout)}
                </p>
              </div>
            )}

            {filteredCategories.length === 0 ? (
              <div className="mt-10 rounded-sm border border-charcoal/12 bg-sand-elevated px-6 py-12 text-center shadow-xs">
                <p className="text-base text-ink-muted">
                  {t(SITE_COPY.menu.noResults)}
                </p>

                {otherTabMatches.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs font-medium text-ink-muted">
                      {t(SITE_COPY.menu.otherMatchesLabel)}
                    </span>
                    {otherTabMatches.map((match) => (
                      <button
                        key={match.tabId}
                        type="button"
                        onClick={() => setActiveTab(match.tabId)}
                        className="press-scale min-h-9 rounded-sm border border-bordeaux/30 bg-sand px-3 py-1.5 text-xs font-medium text-bordeaux hover:bg-bordeaux hover:text-sand focus-visible:outline-2 focus-visible:outline-bordeaux"
                      >
                        {t(match.label)} ({match.count})
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="press-scale mt-5 inline-flex min-h-11 items-center justify-center rounded-sm bg-charcoal px-5 py-2 text-sm font-medium text-sand hover:bg-bordeaux focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                >
                  {t(SITE_COPY.menu.clearSearch)}
                </button>
              </div>
            ) : (
              <div className="mt-10 space-y-12">
                {filteredCategories.map((category) => (
                  <div key={category.id}>
                    <div className="flex items-baseline justify-between gap-4 pb-3">
                      <h3 className="font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                        {t(category.title)}
                      </h3>
                      {category.subtitle && (
                        <span className="text-xs font-semibold tracking-wider text-bordeaux uppercase">
                          {t(category.subtitle)}
                        </span>
                      )}
                    </div>
                    <ScrollHairline />

                    <ul
                      onPointerMove={(e) => {
                        if (e.pointerType === 'mouse') {
                          updateCursorPreviewPosition(e.clientX, e.clientY);
                        }
                      }}
                      className="grid grid-cols-1 gap-x-14 md:grid-cols-2"
                    >
                      {category.items.map((item) => (
                        <li
                          key={item.id}
                          onPointerEnter={(e) => {
                            if (e.pointerType === 'mouse' && item.imageSrc) {
                              updateCursorPreviewPosition(e.clientX, e.clientY);
                              setHoveredItem(item);
                            }
                          }}
                          onPointerLeave={() => setHoveredItem(null)}
                          className="flex items-start justify-between gap-3.5 border-b border-charcoal/10 border-l-2 border-l-transparent py-4 transition-colors hover:border-l-bordeaux hover:bg-sand-elevated/70 sm:gap-4 sm:px-2.5"
                        >
                          {item.imageSrc && (
                            <button
                              type="button"
                              onClick={() => openDishPhoto(item.id)}
                              aria-label={`${t(SITE_COPY.menu.viewPhoto)} ${t(item.name)}`}
                              className="group relative mt-0.5 h-14 w-14 shrink-0 overflow-hidden rounded-xs border border-charcoal/15 bg-charcoal shadow-xs transition-colors hover:border-bordeaux focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux sm:h-15 sm:w-15"
                            >
                              <StaticImage
                                src={item.imageSrc}
                                alt={t(item.name)}
                                fill
                                sizes="80px"
                                className="hover-zoom-img object-cover object-center"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-1 bottom-1 inline-flex h-4 w-4 items-center justify-center rounded-xs bg-charcoal/70 text-sand opacity-80 transition-opacity group-hover:opacity-100"
                              >
                                <Expand className="h-2.5 w-2.5" />
                              </span>
                            </button>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <h4 className="font-serif text-xl font-semibold leading-snug text-charcoal">
                                {t(item.name)}
                              </h4>
                              {item.meta && (
                                <span className="text-xs font-medium text-bordeaux">
                                  · {t(item.meta)}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                                {t(item.description)}
                              </p>
                            )}
                          </div>

                          <span className="shrink-0 pt-0.5 font-sans text-sm font-semibold tabular-nums text-brass-ink sm:text-base">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Concise Editorial Sharing & Friday Couscous Line */}
            <div className="mt-10 flex flex-col justify-between gap-4 border-t border-bordeaux/30 pt-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
                <div>
                  <p className="font-serif text-lg font-medium text-charcoal">
                    {t(SITE_COPY.menu.sharingNoteTitle)}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {t(SITE_COPY.menu.sharingNoteText)}
                  </p>
                </div>
              </div>
              <a
                href="#events"
                className="shrink-0 text-xs font-semibold tracking-wider text-bordeaux uppercase underline decoration-bordeaux/35 underline-offset-4 transition-colors hover:text-bordeaux-dark"
              >
                {t(SITE_COPY.nav.events)}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop mouse-only cursor-following spring & velocity-tilting dish plate */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {hoveredItem?.imageSrc && (
              <motion.div
                data-cursor-plate="true"
                aria-hidden="true"
                style={
                  shouldReduceMotion
                    ? undefined
                    : { transform: plateFollowTransform }
                }
                className={
                  shouldReduceMotion
                    ? 'pointer-events-none fixed right-8 bottom-24 z-30 hidden w-64 lg:block'
                    : 'pointer-events-none fixed top-0 left-0 z-30 hidden w-64 will-change-transform lg:block'
                }
              >
                <motion.div
                  key={hoveredItem.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'scale(0.92)' }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, transform: 'scale(1)' }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'scale(0.94)' }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.1 : 0.2,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="glass-rim overflow-hidden rounded-sm border border-rattan/40 bg-charcoal p-2 text-sand shadow-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-charcoal-soft">
                    <StaticImage
                      src={hoveredItem.imageSrc}
                      alt={t(hoveredItem.name)}
                      fill
                      sizes="260px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-1.5 pt-2.5 pb-1">
                    <p className="truncate font-serif text-base font-medium text-sand">
                      {t(hoveredItem.name)}
                    </p>
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-rattan">
                      {hoveredItem.price}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <PhotoLightbox
        slides={photoSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
