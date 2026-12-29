"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#work", key: "work" as const },
  { href: "/#services", key: "services" as const },
  { href: "/#about", key: "about" as const },
];

export function Navbar() {
  const { t, locale, toggleLocale, theme, toggleTheme, openBrief } = useSite();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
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
    <header className="absolute left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-[1160px] -translate-x-1/2">
      <div className="grid h-[60px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-white/25 bg-[#102338]/35 px-3 text-white shadow-lg shadow-[#102338]/10 backdrop-blur-xl sm:px-5">
        <Link href="/" onClick={() => setOpen(false)} className="group inline-flex w-fit whitespace-nowrap text-white">
          <span className="font-display text-sm font-semibold tracking-[-0.01em]">Alhadi Azumi<span className="text-[#b8eb55]">.</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <button key={l.key} onClick={() => navTo(l.href)} className="rounded-full px-3 py-2 text-xs text-white/85 transition-colors hover:bg-white/10 hover:text-white">
              {t.nav[l.key]}
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-1.5">
          <button onClick={() => openBrief()} className="!hidden !h-9 !rounded-full !bg-[#f8f2e7] !px-4 !text-xs !font-semibold !text-[#182432] md:!inline-flex">
            {locale === "id" ? "Pesan desain" : "Order design"}
          </button>
          <button
            onClick={toggleLocale}
            className="inline-flex h-9 items-center rounded-full px-2 font-mono-label text-[10px] tracking-wide text-white/80 transition-colors hover:text-white"
            aria-label="Switch language"
            title="Switch language"
          >
            {locale.toUpperCase()}
          </button>

          <button onClick={toggleTheme} className="icon-btn !h-9 !w-9 !rounded-full !border-white/30 !text-white hover:!bg-white/10" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button onClick={() => setOpen((v) => !v)} className="icon-btn !h-9 !w-9 !rounded-full !border-white/30 !text-white hover:!bg-white/10 md:!hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className={cn("mt-2 overflow-hidden rounded-2xl border border-white/15 bg-[#102338]/95 text-white shadow-xl backdrop-blur-xl transition-all duration-300 md:hidden", open ? "max-h-72 opacity-100" : "max-h-0 border-transparent opacity-0")}>
        <nav className="mx-auto flex max-w-[1240px] flex-col px-5 py-3" aria-label="Mobile">
          {links.map((l) => (
            <button key={l.key} onClick={() => navTo(l.href)} className="px-1 py-3 text-left text-sm text-white/80 transition-colors hover:text-[#b8eb55]">
              {t.nav[l.key]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
