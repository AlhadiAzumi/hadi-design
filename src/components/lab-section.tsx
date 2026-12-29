"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

type LabTab = "interactions" | "archive";

function ToastDemo() {
  const { locale } = useSite();
  const [toasts, setToasts] = useState<{ id: number; kind: "success" | "error" | "info"; msg: string }[]>([]);
  const push = (kind: "success" | "error" | "info") => {
    const msgs = {
      success: locale === "en" ? "Changes saved." : "Perubahan disimpan.",
      error: locale === "en" ? "Something went wrong." : "Ada kendala, coba lagi.",
      info: locale === "en" ? "New version ready." : "Versi baru tersedia.",
    };
    const id = Date.now() + Math.random();
    setToasts((p) => [...p.slice(-2), { id, kind, msg: msgs[kind] }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2600);
  };
  const icon = { success: CheckCircle2, error: AlertCircle, info: Info };
  const color = {
    success: "text-[#059669] dark:text-[#34d399]",
    error: "text-rose-500",
    info: "text-[var(--accent)]",
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        <button onClick={() => push("success")} className="chip !px-3 !py-1 !text-xs">Success</button>
        <button onClick={() => push("error")} className="chip !px-3 !py-1 !text-xs">Error</button>
        <button onClick={() => push("info")} className="chip !px-3 !py-1 !text-xs">Info</button>
      </div>
      <div className="relative min-h-[164px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
        <div className="absolute bottom-3 left-3 right-3 flex flex-col items-end gap-2">
          <AnimatePresence initial={false}>
            {toasts.map((t) => {
              const Icon = icon[t.kind];
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex w-full max-w-[260px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--fg)] shadow-sm"
                >
                  <Icon size={14} className={cn("shrink-0", color[t.kind])} />
                  <span className="flex-1">{t.msg}</span>
                  <button
                    onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
                    className="text-[var(--muted-2)] hover:text-[var(--fg)] cursor-pointer"
                    aria-label="Dismiss"
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ToggleDemo() {
  const { locale } = useSite();
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const [c, setC] = useState(true);
  const items = [
    { label: locale === "en" ? "Email notifications" : "Notifikasi email", v: a, set: setA },
    { label: locale === "en" ? "Public profile" : "Profil publik", v: b, set: setB },
    { label: locale === "en" ? "Auto-save drafts" : "Simpan draf otomatis", v: c, set: setC },
  ];
  return (
    <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {items.map((it) => (
        <div
          key={it.label}
          onClick={() => it.set(!it.v)}
          className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5"
        >
          <span className="text-sm text-[var(--fg)]">{it.label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={it.v}
            onClick={(e) => {
              e.stopPropagation();
              it.set(!it.v);
            }}
            className={cn(
              "relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer",
              it.v ? "bg-[var(--fg)]" : "bg-[var(--border-strong)]"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-[var(--bg-elev)] transition-transform duration-200",
                it.v ? "translate-x-[18px]" : "translate-x-0.5"
              )}
            />
          </button>
        </div>
      ))}
    </div>
  );
}

function DensityDemo() {
  const { locale } = useSite();
  const [compact, setCompact] = useState(false);
  const rows = [
    { name: locale === "en" ? "Landing page refresh" : "Refresh landing page", status: "Active" },
    { name: locale === "en" ? "Design tokens audit" : "Audit warna & tipe", status: "Review" },
    { name: locale === "en" ? "Mobile nav polish" : "Poles navigasi mobile", status: "Done" },
  ];
  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5">
        <button
          onClick={() => setCompact(false)}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
            !compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]"
          )}
        >
          {locale === "en" ? "Comfort" : "Normal"}
        </button>
        <button
          onClick={() => setCompact(true)}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
            compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]"
          )}
        >
          {locale === "en" ? "Compact" : "Padat"}
        </button>
      </div>
      <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        {rows.map((r) => (
          <div
            key={r.name}
            className={cn(
              "flex items-center justify-between gap-3 transition-all duration-200",
              compact ? "px-3.5 py-2 text-xs" : "px-4 py-3.5 text-sm"
            )}
          >
            <span className="truncate text-[var(--fg)]">{r.name}</span>
            <span className="shrink-0 font-mono-label text-[10px] text-[var(--muted-2)]">{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const archiveItems = [
  { title: "Cyber Day 2026", kind: "Event", tone: "#2d4c7c" },
  { title: "POM PNL 2026", kind: "Pubdok", tone: "#a44a24" },
  { title: "SIGAP", kind: "UI Concept", tone: "#1f5a8a" },
  { title: "TrashChain", kind: "UI Concept", tone: "#2c5e4b" },
];

export function LabSection() {
  const { t, locale } = useSite();
  const [tab, setTab] = useState<LabTab>("interactions");
  const reduce = useReducedMotion();

  return (
    <section
      id="lab"
      className="section-pad scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/50"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
              {t.lab.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">{t.lab.sub}</p>
          </div>

          <div className="flex gap-5 border-b border-[var(--border)] md:border-b-0">
            {(["interactions", "archive"] as const).map((id) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={cn(
                    "relative pb-2 text-sm font-medium transition-colors cursor-pointer",
                    active ? "text-[var(--fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                  )}
                >
                  {id === "interactions" ? t.lab.tabInteractions : t.lab.tabArchive}
                  {active && (
                    <motion.span
                      layoutId="lab-tab-line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--fg)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === "interactions" ? (
            <motion.div
              key="interactions"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-10 grid gap-6 lg:grid-cols-3"
            >
              {[
                { title: t.lab.toastTitle, sub: t.lab.toastSub, demo: <ToastDemo /> },
                { title: t.lab.toggleTitle, sub: t.lab.toggleSub, demo: <ToggleDemo /> },
                { title: t.lab.densityTitle, sub: t.lab.densitySub, demo: <DensityDemo /> },
              ].map((card) => (
                <div key={card.title} className="surface rounded-2xl p-5">
                  <h3 className="font-display text-base font-semibold text-[var(--fg)]">{card.title}</h3>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">{card.sub}</p>
                  <div className="mt-5">{card.demo}</div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="archive"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {archiveItems.map((item, i) => (
                <div key={item.title}>
                  <div
                    className="flex aspect-[4/5] flex-col justify-between rounded-2xl p-5 text-white"
                    style={{ backgroundColor: item.tone }}
                  >
                    <span className="font-mono-label text-[10px] text-white/65">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-semibold tracking-tight">{item.title}</p>
                      <p className="mt-1 text-xs text-white/75">{item.kind}</p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs text-[var(--muted-2)]">
                    {locale === "id" ? "Slot file final" : "Final asset slot"}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
