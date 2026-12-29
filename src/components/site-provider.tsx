"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Locale } from "@/data/projects";
import { ui } from "@/lib/i18n";

type Theme = "dark" | "light";

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  t: (typeof ui)[Locale];
  toast: (msg: string) => void;
  openCommand: () => void;
  closeCommand: () => void;
  commandOpen: boolean;
  openBrief: (presetType?: string) => void;
  closeBrief: () => void;
  briefOpen: boolean;
  briefPreset: string;
};

const SiteContext = createContext<Ctx | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<Theme>("light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefPreset, setBriefPreset] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme") as Theme | null;
    const storedLocale = window.localStorage.getItem("locale") as Locale | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = storedTheme || (prefersDark ? "dark" : "light");
    const initialLocale = storedLocale || "id";
    setThemeState(initialTheme);
    setLocaleState(initialLocale);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    document.documentElement.lang = initialLocale;
    setMounted(true);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    window.localStorage.setItem("theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem("theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem("locale", l);
    document.documentElement.lang = l;
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next = prev === "en" ? "id" : "en";
      window.localStorage.setItem("locale", next);
      document.documentElement.lang = next;
      return next;
    });
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const openBrief = useCallback((presetType?: string) => { setBriefPreset(presetType || ""); setBriefOpen(true); }, []);
  const closeBrief = useCallback(() => setBriefOpen(false), []);

  const t = ui[locale];

  return (
    <SiteContext.Provider
      value={{ locale, setLocale, toggleLocale, theme, setTheme, toggleTheme, t, toast, openCommand, closeCommand, commandOpen, openBrief, closeBrief, briefOpen, briefPreset }}
    >
      <div className="portfolio-frame" style={{ visibility: mounted ? "visible" : "visible" }}>{children}</div>
      <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 px-4">
        <div className={`pointer-events-auto rounded-[4px] border border-[var(--border)] bg-[var(--bg-elev)] px-4 py-2.5 text-sm text-[var(--fg)] shadow-sm transition-all duration-300 ${toastMsg ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {toastMsg}
          </span>
        </div>
      </div>
    </SiteContext.Provider>
  );
}
