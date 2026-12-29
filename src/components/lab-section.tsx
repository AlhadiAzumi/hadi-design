"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bell, SlidersHorizontal, LayoutGrid, Image as ImageIcon, CheckCircle2, AlertCircle, Info, X, Sparkles, Calendar, Shield, Trash2 } from "lucide-react";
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
    setToasts((p) => [...p, { id, kind, msg: msgs[kind] }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2600);
  };
  const icon = { success: CheckCircle2, error: AlertCircle, info: Info };
  const color = { success: "text-[#2E7D5B]", error: "text-[var(--accent)]", info: "text-[#2F6FB0]" };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => push("success")} className="chip !text-[10px]" data-active={false}>Success</button>
        <button onClick={() => push("error")} className="chip !text-[10px]" data-active={false}>Error</button>
        <button onClick={() => push("info")} className="chip !text-[10px]" data-active={false}>Info</button>
      </div>
      <div className="relative min-h-[160px] overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-3">
        <p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">Preview area</p>
        <div className="absolute bottom-3 right-3 left-3 flex flex-col items-end gap-2">
          {toasts.map((t) => { const Icon = icon[t.kind]; return (
            <div key={t.id} className="flex w-full max-w-[280px] items-start gap-2.5 rounded-[4px] border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2.5 shadow-sm">
              <Icon size={15} className={cn("mt-0.5 shrink-0", color[t.kind])} />
              <p className="flex-1 text-xs leading-5 text-[var(--fg)]">{t.msg}</p>
              <button onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))} className="text-[var(--muted-2)] hover:text-[var(--fg)]" aria-label="Dismiss"><X size={13} /></button>
            </div>
          ); })}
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
    { label: locale === "en" ? "Email notifications" : "Notifikasi email", sub: locale === "en" ? "Product updates and notes" : "Update produk dan catatan", v: a, set: setA },
    { label: locale === "en" ? "Public profile" : "Profil publik", sub: locale === "en" ? "Show work to others" : "Tampilkan karya ke orang lain", v: b, set: setB },
    { label: locale === "en" ? "Auto-save drafts" : "Simpan draf otomatis", sub: locale === "en" ? "Keep progress safe" : "Jaga progres tetap aman", v: c, set: setC },
  ];
  return (
    <div className="space-y-2.5">
      {items.map((it) => (
        <div key={it.label} className="flex items-center justify-between gap-4 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
          <div className="min-w-0"><p className="text-sm font-medium text-[var(--fg)]">{it.label}</p><p className="mt-0.5 text-xs text-[var(--muted)]">{it.sub}</p></div>
          <button role="switch" aria-checked={it.v} onClick={() => it.set(!it.v)} className={cn("relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors", it.v ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--border-strong)] bg-[var(--bg-soft)]")}>
            <span className={cn("absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-200", it.v ? "translate-x-[22px]" : "translate-x-0.5")} />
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
    { name: locale === "en" ? "Landing page refresh" : "Refresh landing page", status: locale === "en" ? "In progress" : "Berjalan", tag: "UI" },
    { name: locale === "en" ? "Design tokens audit" : "Audit design token", status: locale === "en" ? "Review" : "Review", tag: "System" },
    { name: locale === "en" ? "Mobile nav polish" : "Poles navigasi mobile", status: locale === "en" ? "Done" : "Selesai", tag: "UX" },
  ];
  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-0.5">
        <button onClick={() => setCompact(false)} className={cn("rounded-[3px] px-3 py-1.5 font-mono-label text-[10px] transition-colors", !compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]")}>{locale === "en" ? "Comfort" : "Normal"}</button>
        <button onClick={() => setCompact(true)} className={cn("rounded-[3px] px-3 py-1.5 font-mono-label text-[10px] transition-colors", compact ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)]")}>{locale === "en" ? "Compact" : "Padat"}</button>
      </div>
      <div className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--bg)]">
        {rows.map((r, i) => (
          <div key={r.name} className={cn("flex items-center justify-between gap-3 border-[var(--border)]", i !== rows.length - 1 ? "border-b" : "", compact ? "px-3 py-2" : "px-4 py-3.5")}>
            <div className="flex items-center gap-3 min-w-0"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" /><span className={cn("truncate text-[var(--fg)]", compact ? "text-xs" : "text-sm")}>{r.name}</span></div>
            <div className="flex items-center gap-3 shrink-0"><span className="hidden sm:inline font-mono-label text-[9px] text-[var(--muted-2)]">{r.tag}</span><span className="font-mono-label text-[9px] text-[var(--muted)]">{r.status}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const archiveItems = [
  { title: "Cyber Day 2026", kind: "Event design", desc: { en: "Visual identity and publication assets for a campus tech event.", id: "Identitas visual dan aset publikasi untuk event teknologi kampus." }, icon: Sparkles, color: "#3E5C8A" },
  { title: "POM PNL 2026", kind: "Publication", desc: { en: "Graphic system and publication materials for campus sports week.", id: "Sistem grafis dan materi publikasi untuk pekan olahraga kampus." }, icon: Calendar, color: "#B85C2C" },
  { title: "SIGAP", kind: "Student project", desc: { en: "UI concept for a computer-vision elderly fall detection project.", id: "Konsep UI untuk proyek deteksi jatuh lansia berbasis computer vision." }, icon: Shield, color: "#2F6FB0" },
  { title: "TrashChain", kind: "Student project", desc: { en: "Interface exploration for a waste-management tracking concept.", id: "Eksplorasi antarmuka untuk konsep pelacakan pengelolaan sampah." }, icon: Trash2, color: "#3A6B57" },
];

export function LabSection() {
  const { t, locale } = useSite();
  const [tab, setTab] = useState<LabTab>("interactions");
  const reduce = useReducedMotion();

  return (
    <section id="lab" className="section-pad scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/45">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{t.lab.label}</p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-5xl">{t.lab.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{t.lab.sub}</p>
          </div>
          <div className="inline-flex w-full rounded-[4px] border border-[var(--border)] bg-[var(--bg-elev)] p-1 md:w-auto">
            <button onClick={() => setTab("interactions")} className={cn("inline-flex flex-1 items-center justify-center gap-2 rounded-[3px] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] transition-colors md:flex-none", tab === "interactions" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]")}><SlidersHorizontal size={14} />{t.lab.tabInteractions}</button>
            <button onClick={() => setTab("archive")} className={cn("inline-flex flex-1 items-center justify-center gap-2 rounded-[3px] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] transition-colors md:flex-none", tab === "archive" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]")}><ImageIcon size={14} />{t.lab.tabArchive}</button>
          </div>
        </div>

        {tab === "interactions" ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[{ icon: Bell, title: t.lab.toastTitle, sub: t.lab.toastSub, demo: <ToastDemo /> }, { icon: SlidersHorizontal, title: t.lab.toggleTitle, sub: t.lab.toggleSub, demo: <ToggleDemo /> }, { icon: LayoutGrid, title: t.lab.densityTitle, sub: t.lab.densitySub, demo: <DensityDemo /> }].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div key={card.title} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }} className="surface flex flex-col rounded-[6px] p-5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-soft)] text-[var(--accent)]"><Icon size={16} /></span>
                    <div><h3 className="font-display text-lg font-semibold tracking-tight text-[var(--fg)]">{card.title}</h3><p className="mt-1 text-sm leading-6 text-[var(--muted)]">{card.sub}</p></div>
                  </div>
                  <div className="mt-5 flex-1">{card.demo}</div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {archiveItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }} className="surface overflow-hidden rounded-[6px]">
                    <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden border-b border-[var(--border)] p-5" style={{ background: `linear-gradient(180deg, ${item.color}14 0%, transparent 65%), var(--bg-soft)` }}>
                      <div className="flex items-start justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-elev)]" style={{ color: item.color }}><Icon size={18} /></span>
                        <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{item.kind}</span>
                      </div>
                      <div>
                        <div className="mb-4 space-y-2 opacity-40"><div className="h-px w-3/4" style={{ backgroundColor: item.color }} /><div className="h-px w-1/2 bg-[var(--muted-2)]" /><div className="h-px w-2/3 bg-[var(--muted-2)]" /></div>
                        <p className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">{item.title}</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm leading-6 text-[var(--muted)]">{item.desc[locale]}</p>
                      <p className="mt-3 font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{locale === "en" ? "Asset slot" : "Slot aset"}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-[var(--muted-2)]"><span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mr-2">Note</span>{t.lab.archiveNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
