'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';
import type { BilingualText, Language } from '@/types/restaurant';

export const SUPPORTED_LANGUAGES: readonly { code: Language; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
  { code: 'fr', label: 'FR' },
  { code: 'es', label: 'ES' },
  { code: 'de', label: 'DE' },
];

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (copy: BilingualText) => string;
}

const STORAGE_KEY = 'alpostogiusto-lang';
const LANG_EVENT = 'alpostogiusto-lang-change';

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isSupportedLanguage(val: string | null): val is Language {
  return (
    val === 'pt' ||
    val === 'en' ||
    val === 'it' ||
    val === 'fr' ||
    val === 'es' ||
    val === 'de'
  );
}

export function pickText(copy: BilingualText, lang: Language): string {
  return copy[lang] ?? copy.en;
}

function subscribeLanguage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedLanguage(saved) ? saved : 'pt';
  } catch {
    return 'pt';
  }
}

function getLanguageServerSnapshot(): Language {
  return 'pt';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in private browsing or restricted iframes
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const t = useCallback(
    (copy: BilingualText) => pickText(copy, lang),
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, t }),
    [lang, setLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
