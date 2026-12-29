"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  SunMoon,
  Languages,
  Copy,
  ExternalLink,
  CornerDownLeft,
  Send,
} from "lucide-react";
import { useSite } from "@/components/site-provider";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  action: () => void;
};

export function CommandPalette() {
  const {
    commandOpen,
    closeCommand,
    openCommand,
    openBrief,
    t,
    locale,
    toggleTheme,
    toggleLocale,
    toast,
  } = useSite();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  const handleClose = useCallback(() => {
    setQ("");
    setActive(0);
    closeCommand();
  }, [closeCommand]);

  const go = (href: string) => {
    handleClose();
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (pathname === "/") {
        setTimeout(
          () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
          60
        );
        return;
      }
    }
    router.push(href);
  };

  const items: Item[] = useMemo(() => {
    const navItems: Item[] = [
      { id: "nav-work", label: `${t.cmd.goto} ${t.nav.work}`, hint: "#work", group: t.cmd.nav, action: () => go("/#work") },
      { id: "nav-lab", label: `${t.cmd.goto} ${t.nav.lab}`, hint: "#lab", group: t.cmd.nav, action: () => go("/#lab") },
      { id: "nav-services", label: `${t.cmd.goto} ${t.nav.services}`, hint: "#services", group: t.cmd.nav, action: () => go("/#services") },
      { id: "nav-about", label: `${t.cmd.goto} ${t.nav.about}`, hint: "#about", group: t.cmd.nav, action: () => go("/#about") },
    ];
    const projectItems: Item[] = projects.flatMap((p) => {
      const list: Item[] = [
        {
          id: `proj-${p.slug}`,
          label: `${t.cmd.open} ${p.name}`,
          hint: locale === "en" ? "Details" : "Detail",
          group: t.cmd.projects,
          action: () => {
            closeCommand();
            router.push(`/work/${p.slug}`);
          },
        },
      ];
      if (p.liveUrl) {
        list.push({
          id: `proj-live-${p.slug}`,
          label: `${p.name} — ${t.work.live}`,
          hint: p.liveUrl.replace(/^https?:\/\//, ""),
          group: t.cmd.projects,
          action: () => {
            window.open(p.liveUrl, "_blank", "noopener,noreferrer");
            closeCommand();
          },
        });
      }
      return list;
    });
    const actions: Item[] = [
      {
        id: "act-brief",
        label: locale === "id" ? "Pesan desain / kirim brief" : "Order a design / send brief",
        hint: "Brief",
        group: t.cmd.actions,
        action: () => {
          closeCommand();
          openBrief();
        },
      },
      { id: "act-theme", label: t.cmd.toggleTheme, hint: "T", group: t.cmd.actions, action: () => { toggleTheme(); closeCommand(); } },
      { id: "act-lang", label: t.cmd.switchLang, hint: "L", group: t.cmd.actions, action: () => { toggleLocale(); closeCommand(); } },
      {
        id: "act-copy",
        label: t.cmd.copyEmail,
        hint: "alhadiazumifw@gmail.com",
        group: t.cmd.actions,
        action: async () => {
          await navigator.clipboard.writeText("alhadiazumifw@gmail.com");
          toast(locale === "en" ? "Email copied" : "Email disalin");
          closeCommand();
        },
      },
    ];
    return [...navItems, ...projectItems, ...actions];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, locale, pathname]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return items;
    return items.filter((i) => `${i.label} ${i.hint || ""} ${i.group}`.toLowerCase().includes(query));
  }, [items, q]);

  useEffect(() => {
    if (!commandOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prev;
    };
  }, [commandOpen]);

  useEffect(() => {
    itemRefs.current[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (commandOpen) handleClose();
        else openCommand();
      }
      if (!commandOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, Math.max(0, filtered.length - 1)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        filtered[active]?.action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, handleClose, openCommand, filtered, active]);

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>();
    filtered.forEach((it) => {
      const arr = map.get(it.group) || [];
      arr.push(it);
      map.set(it.group, arr);
    });
    return Array.from(map.entries());
  }, [filtered]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[11vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <button
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            aria-label="Close command palette"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-[640px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4">
              <Search size={17} className="shrink-0 text-[var(--accent)]" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                placeholder={t.cmd.placeholder}
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted-2)] outline-none"
                aria-label="Search commands"
              />
              <span className="kbd hidden sm:inline">ESC</span>
            </div>
            <div className="max-h-[min(60vh,400px)] overflow-y-auto p-2.5">
              {filtered.length === 0 && (
                <p className="px-3 py-10 text-center text-sm text-[var(--muted)]">{t.cmd.empty}</p>
              )}
              {groups.map(([group, groupItems]) => (
                <div key={group} className="mb-2">
                  <p className="px-3 pb-1.5 pt-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
                    {group}
                  </p>
                  {groupItems.map((item) => {
                    flatIndex += 1;
                    const idx = flatIndex;
                    const isActive = idx === active;
                    const Icon = item.id.startsWith("act-brief")
                      ? Send
                      : item.id.startsWith("act-theme")
                      ? SunMoon
                      : item.id.startsWith("act-lang")
                      ? Languages
                      : item.id.startsWith("act-copy")
                      ? Copy
                      : item.id.includes("live")
                      ? ExternalLink
                      : ArrowRight;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        onMouseEnter={() => setActive(idx)}
                        onClick={item.action}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer",
                          isActive
                            ? "bg-[var(--accent-soft)] text-[var(--fg)]"
                            : "text-[var(--muted)] hover:bg-[var(--bg-soft)]"
                        )}
                      >
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                            isActive
                              ? "bg-[var(--accent)] text-white"
                              : "bg-[var(--bg-soft)] text-[var(--muted)]"
                          )}
                        >
                          <Icon size={14} />
                        </span>
                        <span className="flex-1 truncate font-medium">{item.label}</span>
                        {item.hint && (
                          <span className="hidden truncate font-mono-label text-[10px] text-[var(--muted-2)] sm:inline">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] px-5 py-3 font-mono-label text-[10px] text-[var(--muted-2)]">
              <span className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="kbd">↑</span>
                  <span className="kbd">↓</span> navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="kbd inline-flex items-center">
                    <CornerDownLeft size={9} />
                  </span>{" "}
                  open
                </span>
              </span>
              <span className="hidden sm:inline">@alhdzm</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
