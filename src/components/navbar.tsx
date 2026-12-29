"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#work", key: "work" as const, id: "work" },
  { href: "/#lab", key: "lab" as const, id: "lab" },
  { href: "/#services", key: "services" as const, id: "services" },
  { href: "/#about", key: "about" as const, id: "about" },
];

export function Navbar() {
  const { t, locale, toggleLocale, theme, toggleTheme, openBrief, openCommand } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const pathname = usePathname();
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const isHomeTop = pathname === "/" && !scrolled;
  const effectiveActiveId = pathname === "/" ? activeId : "";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = links.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const navTo = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    router.push(href);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#38bdf8] via-[#1477e0] to-[#a3e635]"
        style={{ scaleX }}
      />

      <header className="fixed left-1/2 top-3.5 z-50 w-[calc(100%-1.5rem)] max-w-[920px] -translate-x-1/2 sm:top-4 sm:w-[calc(100%-2rem)]">
        <div
          className={cn(
            "relative flex h-[56px] items-center justify-between gap-2 rounded-full px-3 transition-all duration-300 sm:px-4",
            isHomeTop
              ? "hero-glass-nav text-white"
              : "scrolled-glass-nav text-[var(--fg)]"
          )}
        >
          <Link
            href="/"
            onClick={() => {
              setOpen(false);
              if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 whitespace-nowrap"
          >
            <span
              className={cn(
                "relative flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold transition-transform duration-300 group-hover:scale-105",
                isHomeTop
                  ? "bg-white text-[#0b69ce] shadow-sm"
                  : "bg-[var(--accent)] text-white"
              )}
            >
              A
              <span
                className={cn(
                  "absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2",
                  isHomeTop
                    ? "border-[#1477e0] bg-[#b8f24f]"
                    : "border-[var(--bg-elev)] bg-[#a3e635]"
                )}
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-[-0.02em]">
              Alhadi<span className="hidden sm:inline"> Azumi</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {links.map((l) => {
              const isActive = effectiveActiveId === l.id;
              return (
                <button
                  key={l.key}
                  onClick={() => navTo(l.href)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                    isHomeTop
                      ? isActive
                        ? "text-white"
                        : "text-white/85 hover:bg-white/12 hover:text-white"
                      : isActive
                      ? "text-[var(--fg)]"
                      : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full",
                        isHomeTop ? "bg-white/20" : "bg-[var(--bg-soft)]"
                      )}
                    />
                  )}
                  {t.nav[l.key]}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={openCommand}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-xs font-medium transition-colors cursor-pointer",
                isHomeTop
                  ? "text-white/90 hover:bg-white/15 hover:text-white"
                  : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
              )}
              aria-label={locale === "id" ? "Cari cepat (Ctrl+K)" : "Quick search (Ctrl+K)"}
              title="Ctrl+K / ⌘K"
            >
              <Search size={15} />
              <span className={cn("hidden rounded-md px-1.5 py-0.5 font-mono-label text-[9px] lg:inline", isHomeTop ? "bg-white/18 text-white/90" : "bg-[var(--bg-soft)] text-[var(--muted-2)] border border-[var(--border)]")}>
                ⌘K
              </span>
            </button>

            <button
              onClick={toggleLocale}
              className={cn(
                "inline-flex h-9 items-center rounded-full px-2.5 font-mono-label text-[10px] font-semibold tracking-wide transition-colors cursor-pointer",
                isHomeTop
                  ? "text-white/90 hover:bg-white/15 hover:text-white"
                  : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
              )}
              aria-label="Switch language"
              title="Switch language"
            >
              {locale.toUpperCase()}
            </button>

            <button
              onClick={toggleTheme}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer",
                isHomeTop
                  ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border-[var(--border)] bg-transparent text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
              )}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => openBrief()}
              className={cn(
                "hidden h-9 items-center rounded-full px-4 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 md:inline-flex cursor-pointer",
                isHomeTop
                  ? "bg-white/26 text-white ring-1 ring-white/40 hover:bg-white hover:text-[#0b69ce]"
                  : "bg-[var(--fg)] text-[var(--bg)] hover:opacity-90"
              )}
            >
              {locale === "id" ? "Pesan desain" : "Order design"}
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors md:hidden cursor-pointer",
                isHomeTop
                  ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border-[var(--border)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
              )}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "mt-2 overflow-hidden rounded-3xl border shadow-xl backdrop-blur-xl transition-all duration-300 md:hidden",
            open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0",
            isHomeTop
              ? "border-white/25 bg-[#0b4b92]/92 text-white"
              : "border-[var(--border)] bg-[var(--bg-elev)]/95 text-[var(--fg)]"
          )}
        >
          <nav className="flex flex-col p-3" aria-label="Mobile">
            {links.map((l) => (
              <button
                key={l.key}
                onClick={() => navTo(l.href)}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer",
                  isHomeTop
                    ? "text-white/90 hover:bg-white/12 hover:text-white"
                    : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
                )}
              >
                {t.nav[l.key]}
                {effectiveActiveId === l.id && (
                  <span className={cn("h-1.5 w-1.5 rounded-full", isHomeTop ? "bg-[#b8f24f]" : "bg-[var(--accent)]")} />
                )}
              </button>
            ))}
            <div className={cn("mt-2 border-t pt-3", isHomeTop ? "border-white/15" : "border-[var(--border)]")}>
              <button
                onClick={() => {
                  setOpen(false);
                  openBrief();
                }}
                className={cn(
                  "flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90 cursor-pointer",
                  isHomeTop ? "bg-white text-[#0b69ce]" : "bg-[var(--fg)] text-[var(--bg)]"
                )}
              >
                {locale === "id" ? "Pesan desain sekarang" : "Order a design"}
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
