"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Bell,
  SlidersHorizontal,
  LayoutGrid,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  Sparkles,
  Calendar,
  Shield,
  Trash2,
} from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

type LabTab = "interactions" | "archive";

function ToastDemo() {
  const { locale } = useSite();
  const [toasts, setToasts] = useState<{ id: number; kind: "success" | "error" | "info"; msg: string }[]>([]);
  const push = (kind: "success" | "error" | "info") => {
    const msgs = {
      success: locale === "en" ? "Changes saved." : "Perubahan disimpan.",
      error: locale === "en" ? "Something went wrong. Try again." : "Terjadi kesalahan. Coba lagi.",
      info: locale === "en" ? "A new version is available." : "Versi baru tersedia.",
    };
    const id = Date.now() + Math.random();
    setToasts((p) => [...p.slice(-2), { id, kind, msg: msgs[kind] }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2800);
  };
  const icon = { success: CheckCircle2, error: AlertCircle, info: Info };
  const color = {
    success: "text-[#059669] dark:text-[#34d399]",
    error: "text-rose-500",
    info: "text-[var(--accent)]",
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => push("success")} className="chip !text-xs" data-active={false}>
          Success
        </button>
        <button onClick={() => push("error")} className="chip !text-xs" data-active={false}>
          Error
        </button>
        <button onClick={() => push("info")} className="chip !text-xs" data-active={false}>
          Info
        </button>
      </div>
      <div className="relative min-h-[168px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
        <p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
          {locale === "id" ? "Area pratinjau — klik tombol di atas" : "Preview area — tap buttons above"}
        </p>
        <div className="absolute bottom-3 left-3 right-3 flex flex-col items-end gap-2">
          <AnimatePresence initial={false}>
            {toasts.map((t) => {
              const Icon = icon[t.kind];
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="flex w-full max-w-[280px] items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 shadow-sm"
                >
                  <Icon size={15} className={cn("mt-0.5 shrink-0", color[t.kind])} />
                  <p className="flex-1 text-xs leading-5 text-[var(--fg)]">{t.msg}</p>
                  <button
                    onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
                    className="text-[var(--muted-2)] hover:text-[var(--fg)] cursor-pointer"
                    aria-label="Dismiss"
                  >
                    <X size={13} />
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
    {
      label: locale === "en" ? "Email notifications" : "Notifikasi email",
      sub: locale === "en" ? "Product updates and notes" : "Update produk dan catatan",
      v: a,
      set: setA,
    },
    {
      label: locale === "en" ? "Public profile" : "Profil publik",
      sub: locale === "en" ? "Show work to others" : "Tampilkan karya ke orang lain",
      v: b,
      set: setB,
    },
    {
      label: locale === "en" ? "Auto-save drafts" : "Simpan draf otomatis",
      sub: locale === "en" ? "Keep progress safe" : "Jaga progres tetap aman",
      v: c,
      set: setC,
    },
  ];
  return (
    <div className="space-y-2.5">
      {items.map((it) => (
        <div
          key={it.label}
          onClick={() => it.set(!it.v)}
          className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--border-strong)]"
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--fg)]">{it.label}</p>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{it.sub}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={it.v}
            onClick={(e) => {
              e.stopPropagation();
              it.set(!it.v);
            }}
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors cursor-pointer",
              it.v
                ? "border-[var(--accent)] bg-[var(--accent)]"
                : "border-[var(--border-strong)] bg-[var(--bg-soft)]"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-200",
                it.v ? "translate-x-[22px]" : "translate-x-0.5"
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
    {
      name: locale === "en" ? "Landing page refresh" : "Refresh landing page",
      status: locale === "en" ? "In progress" : "Berjalan",
      tag: "UI",
    },
    {
      name: locale === "en" ? "Design tokens audit" : "Audit design token",
      status: locale === "en" ? "Review" : "Review",
      tag: "System",
    },
    {
      name: locale === "en" ? "Mobile nav polish" : "Poles navigasi mobile",
      status: locale === "en" ? "Done" : "Selesai",
      tag: "UX",
    },
  ];
  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-1">
        <button
          onClick={() => setCompact(false)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
            !compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]"
          )}
        >
          {locale === "en" ? "Comfort" : "Normal"}
        </button>
        <button
          onClick={() => setCompact(true)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
            compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]"
          )}
        >
          {locale === "en" ? "Compact" : "Padat"}
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
        {rows.map((r, i) => (
          <div
            key={r.name}
            className={cn(
              "flex items-center justify-between gap-3 border-[var(--border)] transition-all duration-200",
              i !== rows.length - 1 ? "border-b" : "",
              compact ? "px-3.5 py-2" : "px-4 py-3.5"
            )}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className={cn("truncate text-[var(--fg)]", compact ? "text-xs" : "text-sm")}>
                {r.name}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden rounded-full bg-[var(--bg-soft)] px-2 py-0.5 font-mono-label text-[9px] text-[var(--muted-2)] sm:inline">
                {r.tag}
              </span>
              <span className="font-mono-label text-[10px] text-[var(--muted)]">{r.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const archiveItems = [
  {
    title: "Cyber Day 2026",
    kind: "Event design",
    desc: {
      en: "Visual identity and publication assets for a campus tech event.",
      id: "Identitas visual dan aset publikasi untuk event teknologi kampus.",
    },
    icon: Sparkles,
    color: "#1477e0",
  },
  {
    title: "POM PNL 2026",
    kind: "Publication",
    desc: {
      en: "Graphic system and publication materials for campus sports week.",
      id: "Sistem grafis dan materi publikasi untuk pekan olahraga kampus.",
    },
    icon: Calendar,
    color: "#ea580c",
  },
  {
    title: "SIGAP",
    kind: "Student project",
    desc: {
      en: "UI concept for a computer-vision elderly fall detection project.",
      id: "Konsep UI untuk proyek deteksi jatuh lansia berbasis computer vision.",
    },
    icon: Shield,
    color: "#2563eb",
  },
  {
    title: "TrashChain",
    kind: "Student project",
    desc: {
      en: "Interface exploration for a waste-management tracking concept.",
      id: "Eksplorasi antarmuka untuk konsep pelacakan pengelolaan sampah.",
    },
    icon: Trash2,
    color: "#059669",
  },
];

export function LabSection() {
  const { t, locale } = useSite();
  const [tab, setTab] = useState<LabTab>("interactions");
  const reduce = useReducedMotion();

  return (
    <section
      id="lab"
      className="section-pad scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/55"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{t.lab.label}</p>
            <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">
              {t.lab.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{t.lab.sub}</p>
          </div>

          <div className="inline-flex w-full rounded-full border border-[var(--border)] bg-[var(--bg-elev)] p-1 md:w-auto">
            {(
              [
                { id: "interactions" as const, icon: SlidersHorizontal, label: t.lab.tabInteractions },
                { id: "archive" as const, icon: ImageIcon, label: t.lab.tabArchive },
              ]
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors md:flex-none cursor-pointer",
                    active ? "text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="lab-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[var(--fg)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={14} />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === "interactions" ? (
            <motion.div
              key="interactions"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid gap-5 lg:grid-cols-3"
            >
              {[
                { icon: Bell, title: t.lab.toastTitle, sub: t.lab.toastSub, demo: <ToastDemo /> },
                { icon: SlidersHorizontal, title: t.lab.toggleTitle, sub: t.lab.toggleSub, demo: <ToggleDemo /> },
                { icon: LayoutGrid, title: t.lab.densityTitle, sub: t.lab.densitySub, demo: <DensityDemo /> },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="surface flex flex-col rounded-3xl p-5 transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon size={17} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--fg)]">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 text-sm leading-6 text-[var(--muted)]">{card.sub}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex-1">{card.demo}</div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="archive"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-10"
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {archiveItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="surface overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
                    >
                      <div
                        className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden border-b border-[var(--border)] p-5"
                        style={{
                          background: `radial-gradient(circle at 80% 10%, ${item.color}26, transparent 60%), var(--bg-soft)`,
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <span
                            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] shadow-sm"
                            style={{ color: item.color }}
                          >
                            <Icon size={18} />
                          </span>
                          <span className="rounded-full bg-[var(--bg-elev)]/80 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                            {item.kind}
                          </span>
                        </div>
                        <div>
                          <div className="mb-4 space-y-2 opacity-50">
                            <div className="h-0.5 w-3/4 rounded-full" style={{ backgroundColor: item.color }} />
                            <div className="h-0.5 w-1/2 rounded-full bg-[var(--muted-2)]" />
                            <div className="h-0.5 w-2/3 rounded-full bg-[var(--muted-2)]" />
                          </div>
                          <p className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">
                            {item.title}
                          </p>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-sm leading-6 text-[var(--muted)]">{item.desc[locale]}</p>
                        <p className="mt-3 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                          {locale === "en" ? "Asset slot" : "Slot aset"}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 text-sm text-[var(--muted-2)]">
                <span className="mr-2 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
                  Note
                </span>
                {t.lab.archiveNote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
