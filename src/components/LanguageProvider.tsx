"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  LOCALE_OPTIONS,
  TRANSLATIONS,
  type Locale,
  type TranslationDictionary,
} from "@/data/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
  dir: "ltr" | "rtl";
}

const STORAGE_KEY = "vini-campaign-locale";

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: TRANSLATIONS.en,
  dir: "ltr",
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
        if (saved && (saved === "en" || saved === "fr" || saved === "ar")) {
          setLocaleState(saved);
        }
      } catch {
        // Ignore storage access errors
      }
    });
  }, []);

  useEffect(() => {
    const option =
      LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];
    document.documentElement.lang = option.code;
    document.documentElement.dir = option.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, option.code);
    } catch {
      // Ignore storage access errors
    }
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
  };

  const option =
    LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
        dir: option.dir,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

