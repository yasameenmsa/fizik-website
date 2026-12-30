"use client";

import i18next from "i18next";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { initReactI18next } from "react-i18next";
import type { Lang } from "@/lib/data";
import { translations } from "@/lib/translations";

let initialized = false;
function ensureI18n() {
  if (initialized) return;
  initialized = true;
  void i18next.use(initReactI18next).init({
    resources: translations,
    lng: "ar",
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
  });
}

// Initialize at module load so server prerendering already renders real
// Arabic text instead of translation keys (no flash of keys on hydration).
ensureI18n();

interface LanguageCtx {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageCtx>({ lang: "ar", setLang: () => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");

  useEffect(() => {
    ensureI18n();
    const stored = (localStorage.getItem("fizik-lang") ||
      document.cookie.match(/fizik-lang=(ar|en)/)?.[1]) as Lang | null;
    const initial: Lang = stored === "en" ? "en" : "ar";
    setLangState(initial);
    void i18next.changeLanguage(initial);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    ensureI18n();
    void i18next.changeLanguage(next);
    localStorage.setItem("fizik-lang", next);
    document.cookie = `fizik-lang=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
