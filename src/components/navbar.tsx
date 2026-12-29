"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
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

  const isHomeTop = pathname === "/" && !scrolled;
  const effectiveActiveId = pathname === "/" ? activeId : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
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
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px] md:hidden"
        />
      )}
      <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-[820px] -translate-x-1/2 sm:w-[calc(100%-2rem)]">
      <div
        className={cn(
          "flex h-[52px] items-center justify-between gap-2 rounded-full px-3 transition-all duration-300 sm:px-4",
          isHomeTop ? "hero-glass-nav text-white" : "scrolled-glass-nav text-[var(--fg)]"
        )}
      >
        <Link
          href="/"
          onClick={() => {
            setOpen(false);
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 whitespace-nowrap"
        >
          <span
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
              isHomeTop ? "bg-white text-[#0b69ce]" : "bg-[var(--fg)] text-[var(--bg)]"
            )}
          >
            A
          </span>
          <span className="font-display text-sm font-semibold tracking-[-0.02em]">
            Alhadi
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {links.map((l) => {
            const isActive = effectiveActiveId === l.id;
            return (
              <button
                key={l.key}
                onClick={() => navTo(l.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer",
                  isHomeTop
                    ? isActive
                      ? "bg-white/18 text-white"
                      : "text-white/85 hover:text-white"
                    : isActive
                    ? "bg-[var(--bg-soft)] text-[var(--fg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
              >
                {t.nav[l.key]}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            onClick={openCommand}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
              isHomeTop
                ? "text-white/85 hover:bg-white/14 hover:text-white"
                : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
            )}
            aria-label={locale === "id" ? "Cari (Ctrl+K)" : "Search (Ctrl+K)"}
            title="Ctrl+K"
          >
            <Search size={14} />
          </button>

          <button
            onClick={toggleLocale}
            className={cn(
              "inline-flex h-8 items-center rounded-full px-2 font-mono-label text-[10px] font-medium tracking-wide transition-colors cursor-pointer",
              isHomeTop
                ? "text-white/85 hover:bg-white/14 hover:text-white"
                : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
            )}
            aria-label="Switch language"
          >
            {locale.toUpperCase()}
          </button>

          <button
            onClick={toggleTheme}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
              isHomeTop
                ? "text-white/85 hover:bg-white/14 hover:text-white"
                : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
            )}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            onClick={() => openBrief()}
            className={cn(
              "ml-1 hidden h-8 items-center rounded-full px-3.5 text-xs font-semibold transition-colors md:inline-flex cursor-pointer",
              isHomeTop
                ? "bg-white/22 text-white hover:bg-white hover:text-[#0b69ce]"
                : "bg-[var(--fg)] text-[var(--bg)] hover:opacity-90"
            )}
          >
            {locale === "id" ? "Pesan" : "Contact"}
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors md:hidden cursor-pointer",
              isHomeTop
                ? "text-white hover:bg-white/15"
                : "text-[var(--fg)] hover:bg-[var(--bg-soft)]"
            )}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mt-2 overflow-hidden rounded-2xl border shadow-lg backdrop-blur-xl transition-all duration-200 md:hidden",
          open ? "max-h-80 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0",
          isHomeTop
            ? "border-white/20 bg-[#0b4a91]/94 text-white"
            : "border-[var(--border)] bg-[var(--bg-elev)]/96 text-[var(--fg)]"
        )}
      >
        <nav className="flex flex-col p-2.5" aria-label="Mobile">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => navTo(l.href)}
              className={cn(
                "rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer",
                isHomeTop
                  ? "text-white/90 hover:bg-white/10"
                  : "text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--fg)]"
              )}
            >
              {t.nav[l.key]}
            </button>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              openBrief();
            }}
            className={cn(
              "mt-2 rounded-full px-4 py-2.5 text-center text-sm font-semibold cursor-pointer",
              isHomeTop ? "bg-white text-[#0b69ce]" : "bg-[var(--fg)] text-[var(--bg)]"
            )}
          >
            {locale === "id" ? "Pesan desain" : "Send a brief"}
          </button>
        </nav>
      </div>
    </header>
    </>
  );
}
