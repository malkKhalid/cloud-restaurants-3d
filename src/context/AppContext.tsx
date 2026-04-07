"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translations, type Locale, type TranslationKeys } from "@/i18n/translations";

interface AppContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKeys;
  dir: "ltr" | "rtl";
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedLocale = localStorage.getItem("cr-locale") as Locale | null;
    const savedTheme = localStorage.getItem("cr-theme") as "dark" | "light" | null;
    if (savedLocale && translations[savedLocale]) setLocaleState(savedLocale);
    if (savedTheme) setTheme(savedTheme);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("cr-locale", l);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("cr-theme", next);
      return next;
    });
  }, []);

  const t = translations[locale] as TranslationKeys;
  const dir = t.dir as "ltr" | "rtl";

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", locale);
    document.documentElement.setAttribute("data-theme", theme);
  }, [dir, locale, theme]);

  return (
    <AppContext.Provider value={{ locale, setLocale, t, dir, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
