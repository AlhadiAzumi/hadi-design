"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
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

const listeners = new Set<() => void>();
const notifyStore = () => listeners.forEach((fn) => fn());
const subscribeStore = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

const getStoredTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  return (window.localStorage.getItem("theme") as Theme | null) || "light";
};

const getStoredLocale = (): Locale => {
  if (typeof window === "undefined") return "id";
  return (window.localStorage.getItem("locale") as Locale | null) || "id";
};

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeStore, getStoredTheme, () => "light" as Theme);
  const locale = useSyncExternalStore(subscribeStore, getStoredLocale, () => "id" as Locale);
  const [commandOpen, setCommandOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefPreset, setBriefPreset] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = React.useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = locale;
  }, [theme, locale]);

  const setTheme = useCallback((next: Theme) => {
    window.localStorage.setItem("theme", next);
    notifyStore();
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = getStoredTheme() === "dark" ? "light" : "dark";
    window.localStorage.setItem("theme", next);
    notifyStore();
  }, []);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem("locale", next);
    notifyStore();
  }, []);

  const toggleLocale = useCallback(() => {
    const next: Locale = getStoredLocale() === "en" ? "id" : "en";
    window.localStorage.setItem("locale", next);
    notifyStore();
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const openBrief = useCallback((presetType?: string) => {
    setBriefPreset(presetType || "");
    setBriefOpen(true);
  }, []);
  const closeBrief = useCallback(() => setBriefOpen(false), []);

  const t = ui[locale];

  return (
    <SiteContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        theme,
        setTheme,
        toggleTheme,
        t,
        toast,
        openCommand,
        closeCommand,
        commandOpen,
        openBrief,
        closeBrief,
        briefOpen,
        briefPreset,
      }}
    >
      <div className="portfolio-frame">{children}</div>
      <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 px-4">
        <div
          className={`pointer-events-auto rounded-full border border-[var(--border)] bg-[var(--bg-elev)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] shadow-lg shadow-slate-900/10 transition-all duration-300 ${
            toastMsg ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
            {toastMsg}
          </span>
        </div>
      </div>
    </SiteContext.Provider>
  );
}
