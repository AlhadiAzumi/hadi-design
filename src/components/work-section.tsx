"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ArrowRight,
  LayoutGrid,
  List,
  Search,
  X,
  Eye,
  RotateCcw,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { projects, type Project, type Discipline } from "@/data/projects";
import { cn } from "@/lib/utils";

/* ---------- Mini previews (interactive UI/UX widgets) ---------- */
function SakunodePreview() {
  const [mode, setMode] = useState<"expense" | "income">("expense");
  const data = mode === "expense" ? [42, 65, 38, 70, 54, 48] : [55, 48, 72, 60, 80, 66];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const total = mode === "expense" ? "Rp 1.240k" : "Rp 2.800k";
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {(["expense", "income"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className="chip !px-3 !py-1 !text-[11px]"
              data-active={mode === m}
            >
              {m === "expense" ? "Expense" : "Income"}
            </button>
          ))}
        </div>
        <span className="font-mono-label text-[10px] text-[var(--muted-2)]">interactive</span>
      </div>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              {mode === "expense" ? "Spent this week" : "Received this week"}
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-[var(--fg)]">{total}</p>
          </div>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 font-mono-label text-[9px] font-medium",
              mode === "expense"
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "bg-[#10b981]/12 text-[#059669] dark:text-[#34d399]"
            )}
          >
            {mode === "expense" ? "outflow" : "inflow"}
          </span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-2">
          {data.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-full w-full items-end">
                <div
                  className="w-full rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    background:
                      mode === "expense"
                        ? "linear-gradient(180deg,#1477e0,#1477e040)"
                        : "linear-gradient(180deg,#10b981,#10b98140)",
                  }}
                />
              </div>
              <span className="font-mono-label text-[9px] text-[var(--muted-2)]">{labels[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LostFoundPreview() {
  const [filter, setFilter] = useState<"all" | "lost" | "found">("all");
  const items = [
    { name: "Student ID Card", loc: "Library", status: "lost" as const, color: "#1477e0" },
    { name: "Black Umbrella", loc: "Parking A", status: "found" as const, color: "#10b981" },
    { name: "USB Drive 32GB", loc: "Lab 2", status: "lost" as const, color: "#1477e0" },
  ];
  const visible = items.filter((it) => filter === "all" || it.status === filter);
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1.5">
        {(["all", "lost", "found"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className="chip !px-3 !py-1 !text-[11px] capitalize"
            data-active={filter === f}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {visible.map((it) => (
          <div
            key={it.name}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono-label text-[11px] font-semibold"
                style={{
                  backgroundColor: `${it.color}18`,
                  color: it.color,
                }}
              >
                {it.status === "lost" ? "?" : "✓"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--fg)]">{it.name}</p>
                <p className="text-[11px] text-[var(--muted-2)]">{it.loc}</p>
              </div>
            </div>
            <span
              className="shrink-0 rounded-full px-2.5 py-0.5 font-mono-label text-[9px] font-medium uppercase tracking-wide"
              style={{ backgroundColor: `${it.color}16`, color: it.color }}
            >
              {it.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PseudonymPreview() {
  const [themeIdx, setThemeIdx] = useState(0);
  const themes = [
    { name: "Lavender", bg: "#F4EEFF", card: "#FFFFFF", ink: "#2E1F47", accent: "#7A63B8", msg: "you make hard days feel lighter. keep going." },
    { name: "Sky", bg: "#EAF4FF", card: "#FFFFFF", ink: "#12304D", accent: "#1477E0", msg: "proud of you for showing up today, quietly." },
    { name: "Mint", bg: "#ECFCF5", card: "#FFFFFF", ink: "#163B2E", accent: "#0E9F6E", msg: "your work matters more than you think." },
  ];
  const th = themes[themeIdx];
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1.5">
        {themes.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setThemeIdx(i)}
            className="chip !px-3 !py-1 !text-[11px]"
            data-active={themeIdx === i}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div
        className="rounded-2xl border p-4 transition-colors duration-300"
        style={{ backgroundColor: th.bg, borderColor: `${th.accent}35` }}
      >
        <div
          className="mx-auto max-w-[270px] rounded-2xl border p-4 shadow-sm transition-colors duration-300"
          style={{ backgroundColor: th.card, borderColor: `${th.accent}25` }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[9px] uppercase tracking-[0.16em]" style={{ color: th.accent }}>
              anonymous
            </span>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: th.accent }} />
          </div>
          <p className="mt-3 font-display text-[15px] leading-6" style={{ color: th.ink }}>
            &ldquo;{th.msg}&rdquo;
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono-label text-[9px]" style={{ color: `${th.ink}85` }}>
              pseudonym.site
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono-label text-[9px] font-medium"
              style={{ backgroundColor: `${th.accent}18`, color: th.accent }}
            >
              {th.name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataLearnersPreview() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const modules = [
    { name: "Web Programming", tag: "W06", dot: "#1477e0" },
    { name: "Data Structures", tag: "W06", dot: "#84cc16" },
    { name: "Database Systems", tag: "W05", dot: "#f97316" },
    { name: "UI/UX Basics", tag: "W04", dot: "#eab308" },
  ];
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1.5">
        {(["grid", "list"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className="chip !px-3 !py-1 !text-[11px] capitalize"
            data-active={view === v}
          >
            {v}
          </button>
        ))}
      </div>
      <div className={cn(view === "grid" ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2")}>
        {modules.map((m) => (
          <div
            key={m.name}
            className={cn(
              "rounded-2xl border border-[var(--border)] bg-[var(--bg)]",
              view === "grid" ? "p-3" : "flex items-center justify-between px-3.5 py-2.5"
            )}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: m.dot }} />
              <p className={cn("truncate font-medium text-[var(--fg)]", view === "grid" ? "text-xs" : "text-sm")}>
                {m.name}
              </p>
            </div>
            <span className={cn("font-mono-label text-[9px] text-[var(--muted-2)]", view === "grid" ? "mt-2.5 block" : "")}>
              {m.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewFor({ slug }: { slug: string }) {
  switch (slug) {
    case "sakunode":
      return <SakunodePreview />;
    case "campus-lost-found":
      return <LostFoundPreview />;
    case "pseudonym":
      return <PseudonymPreview />;
    case "datalearners":
      return <DataLearnersPreview />;
    default:
      return null;
  }
}

/* ---------- Graphic plates ---------- */
function LogoPlate({ project }: { project: Project }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center p-8"
      style={{ background: `radial-gradient(circle at 50% 35%, ${project.accent}1f, transparent 70%)` }}
    >
      <div className="relative flex h-28 w-28 items-center justify-center rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-elev)] shadow-md sm:h-32 sm:w-32">
        <div className="absolute inset-3 rounded-[16px] border border-dashed border-[var(--border-strong)] opacity-70" />
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" className="text-[var(--fg)]">
          <path d="M7 3h7l3 3v15H7z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M14 3v3h3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 12l1.5 1.5L14 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 17h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span
          className="absolute -right-2 -top-2 h-5 w-5 rounded-full border-2 border-[var(--bg-elev)]"
          style={{ backgroundColor: project.accent }}
        />
      </div>
      <p className="mt-6 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
        Scan Pilgan / mark study
      </p>
      <p className="mt-1 text-center font-display text-lg font-semibold tracking-tight text-[var(--fg)]">
        Logo mark
      </p>
    </div>
  );
}

function PosterPlate({ project, index }: { project: Project; index: number }) {
  const { locale } = useSite();
  const slide = project.slides?.[0];
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white sm:p-6"
      style={{
        background: `linear-gradient(150deg, ${slide?.tone || project.accent} 0%, ${project.accent} 52%, #0f1f33 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-[24%] top-[10%] aspect-square w-[68%] rounded-full border border-white/25 bg-white/15 blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-[26%] -left-[12%] aspect-square w-[74%] rounded-full border border-white/25 bg-[#b8f24f]/25"
      />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono-label text-[9px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          {project.aspect}
        </span>
        <span className="font-mono-label text-[9px] uppercase tracking-[0.12em] text-white/80">
          {locale === "id" ? "Slot karya" : "Artwork slot"}
        </span>
      </div>
      <div className="relative z-10 my-5">
        <span className="font-serif-display text-6xl leading-none text-white/90 sm:text-7xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="mt-3 max-w-[260px] font-display text-2xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl">
          {project.name}
        </p>
        <p className="mt-2 max-w-[240px] text-xs leading-5 text-white/82">
          {slide?.note[locale] || project.category}
        </p>
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/30 pt-3">
        <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.12em]">
          {project.category.split("/")[0].trim()}
        </span>
        <span className="font-mono-label text-[9px] uppercase tracking-[0.12em] text-white/80">
          Poster / Event
        </span>
      </div>
    </div>
  );
}

function MotionPlate({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-6"
      style={{ background: `linear-gradient(140deg, ${project.accent} 0%, #0f172a 72%)` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.14em] text-white/90">
          Motion / MP4
        </span>
        <span className="font-mono-label text-[10px] text-white/60">{project.aspect}</span>
      </div>
      <div className="flex flex-1 items-center justify-center py-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5l11 7-11 7z" />
          </svg>
        </div>
      </div>
      <div>
        <p className="font-display text-xl font-semibold tracking-tight text-white">{project.name}</p>
        <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-white/65">
          Promo sequence / loop-ready
        </p>
      </div>
    </div>
  );
}

function disciplineLabel(d: Discipline, locale: string) {
  const map: Record<Discipline, { en: string; id: string }> = {
    uiux: { en: "UI/UX & SaaS", id: "UI/UX & SaaS" },
    logo: { en: "Logo & Brand", id: "Logo & Brand" },
    poster: { en: "Poster & Event", id: "Poster & Event" },
    motion: { en: "Motion & Photo", id: "Motion & Foto" },
  };
  return map[d][locale as "en" | "id"];
}

/* ---------- Quick Preview Modal ---------- */
function QuickPreviewModal({
  project,
  index,
  onClose,
}: {
  project: Project | null;
  index: number;
  onClose: () => void;
}) {
  const { locale, t } = useSite();

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
        >
          <button
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
            aria-label="Close preview"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
                    {disciplineLabel(project.discipline, locale)}
                  </span>
                  <span className="font-mono-label text-[11px] text-[var(--muted-2)]">{project.year}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
                  {project.name}
                </h3>
              </div>
              <button onClick={onClose} className="icon-btn shrink-0" aria-label="Close preview">
                <X size={16} />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {project.discipline === "uiux" ? (
                <div className="p-4">
                  <PreviewFor slug={project.slug} />
                </div>
              ) : (
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {project.image ? (
                    <Image src={project.image} alt={project.name} width={960} height={600} className="h-full w-full object-cover" />
                  ) : project.discipline === "logo" ? (
                    <LogoPlate project={project} />
                  ) : project.discipline === "motion" ? (
                    <MotionPlate project={project} />
                  ) : (
                    <PosterPlate project={project} index={index} />
                  )}
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">{project.description[locale]}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-1 font-mono-label text-[10px] text-[var(--muted)]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2.5"
                  >
                    {t.work.live} <ArrowUpRight size={14} />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2.5"
                  >
                    <GithubIcon width={14} height={14} /> {t.work.repo}
                  </a>
                )}
              </div>
              <Link
                href={`/work/${project.slug}`}
                onClick={onClose}
                className="btn-primary !py-2.5"
              >
                {locale === "id" ? "Buka studi kasus lengkap" : "Open full case study"}
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Project visual wrapper ---------- */
function ProjectVisual({
  project,
  index,
  onQuickView,
}: {
  project: Project;
  index: number;
  onQuickView: () => void;
}) {
  const { locale } = useSite();
  if (project.discipline === "uiux") {
    if (project.image) {
      return (
        <div
          role="button"
          tabIndex={0}
          onClick={onQuickView}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onQuickView(); } }}
          className="group/visual relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]"
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover/visual:scale-[1.03]"
          />
        </div>
      );
    }
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]/60 p-3.5">
        <PreviewFor slug={project.slug} />
      </div>
    );
  }
  const aspectClass =
    project.aspect === "1:1"
      ? "aspect-square"
      : project.aspect === "4:5"
      ? "aspect-[4/5]"
      : project.aspect === "16:9"
      ? "aspect-video"
      : "aspect-[16/10]";
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onQuickView}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onQuickView(); } }}
      aria-label={`${locale === "id" ? "Pratinjau cepat" : "Quick preview"} ${project.name}`}
      className={cn(
        "group/visual relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] transition-transform duration-300 group-hover:-translate-y-0.5",
        aspectClass
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover/visual:scale-[1.04]"
        />
      ) : project.discipline === "logo" ? (
        <LogoPlate project={project} />
      ) : project.discipline === "motion" ? (
        <MotionPlate project={project} />
      ) : (
        <PosterPlate project={project} index={index} />
      )}
      <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover/visual:opacity-100">
        <Eye size={12} /> {locale === "id" ? "Intip" : "Preview"}
      </span>
    </div>
  );
}

/* ---------- Gallery card ---------- */
function GalleryCard({
  project,
  index,
  onQuickView,
}: {
  project: Project;
  index: number;
  onQuickView: () => void;
}) {
  const { t, locale } = useSite();
  const reduce = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");
  const spanClass =
    project.aspect === "4:5" || project.aspect === "1:1" ? "md:col-span-4" : "md:col-span-6";

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-4 transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-soft)] sm:p-5",
        spanClass
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-mono-label text-[10px] font-medium text-[var(--muted-2)]">{num}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
          <span className="truncate font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
            {project.category}
          </span>
        </div>
        <span className="rounded-full bg-[var(--bg-soft)] px-2.5 py-0.5 font-mono-label text-[10px] text-[var(--muted-2)]">
          {project.year}
        </span>
      </div>

      <ProjectVisual project={project} index={index} onQuickView={onQuickView} />

      <div className="mt-4 flex-1 border-b border-[var(--border)] pb-4">
        <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
          {disciplineLabel(project.discipline, locale)}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[var(--fg)] sm:text-2xl">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{project.tagline[locale]}</p>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
          >
            {t.work.caseStudy}
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t.work.live} <ArrowUpRight size={13} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              <GithubIcon width={13} height={13} /> {t.work.repo}
            </a>
          )}
        </div>
        <button
          type="button"
          onClick={onQuickView}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] cursor-pointer"
        >
          <Eye size={12} /> {locale === "id" ? "Intip" : "Quick"}
        </button>
      </div>
    </motion.article>
  );
}

/* ---------- Index ledger view ---------- */
function IndexView({ items }: { items: Project[] }) {
  const { t, locale } = useSite();
  const router = useRouter();
  const [hovered, setHovered] = useState<{ slug: string; x: number; y: number } | null>(null);
  const hoveredProject = items.find((p) => p.slug === hovered?.slug);

  const previewLeft =
    typeof window !== "undefined" && hovered
      ? Math.min(Math.max(16, hovered.x + 20), window.innerWidth - 236)
      : 0;
  const previewTop =
    typeof window !== "undefined" && hovered
      ? Math.min(Math.max(16, hovered.y - 110), window.innerHeight - 250)
      : 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)]">
      <div className="overflow-x-auto">
        <table className="ledger min-w-[720px]">
          <thead>
            <tr>
              <th className="num">No.</th>
              <th>{locale === "en" ? "Title" : "Judul"}</th>
              <th>{t.work.discipline}</th>
              <th>{t.work.year}</th>
              <th>{t.work.tools}</th>
              <th>{t.work.scope}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p, i) => (
              <tr
                key={p.slug}
                tabIndex={0}
                className="group cursor-pointer outline-none"
                onMouseEnter={(e) => setHovered({ slug: p.slug, x: e.clientX, y: e.clientY })}
                onMouseMove={(e) => setHovered({ slug: p.slug, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setHovered(null)}
                onClick={() => router.push(`/work/${p.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(`/work/${p.slug}`);
                  }
                }}
              >
                <td className="num">{String(i + 1).padStart(2, "0")}</td>
                <td>
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.accent }} />
                    <span className="font-semibold text-[var(--fg)]">{p.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </div>
                </td>
                <td>
                  <span className="rounded-full bg-[var(--bg-soft)] px-2.5 py-1 font-mono-label text-[10px] text-[var(--muted)]">
                    {disciplineLabel(p.discipline, locale)}
                  </span>
                </td>
                <td className="font-mono-label text-[11px]">{p.year}</td>
                <td>
                  <span className="text-[13px]">{p.tools.slice(0, 3).join(", ")}</span>
                </td>
                <td>
                  <span className="text-[13px]">{p.scope[locale]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hovered && hoveredProject && (
        <div
          className="pointer-events-none fixed z-50 hidden lg:block"
          style={{ left: previewLeft, top: previewTop }}
        >
          <div className="w-[216px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-2.5 shadow-2xl">
            <div
              className={cn(
                "overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]",
                hoveredProject.aspect === "4:5"
                  ? "aspect-[4/5]"
                  : hoveredProject.aspect === "1:1"
                  ? "aspect-square"
                  : "aspect-[16/10]"
              )}
            >
              {hoveredProject.image ? (
                <Image
                  src={hoveredProject.image}
                  alt={hoveredProject.name}
                  width={200}
                  height={160}
                  className="h-full w-full object-cover"
                />
              ) : hoveredProject.discipline === "logo" ? (
                <LogoPlate project={hoveredProject} />
              ) : hoveredProject.discipline === "motion" ? (
                <MotionPlate project={hoveredProject} />
              ) : hoveredProject.discipline === "poster" ? (
                <PosterPlate project={hoveredProject} index={items.indexOf(hoveredProject)} />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <div
                    className="mb-3 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: hoveredProject.accent }}
                  />
                  <p className="font-display text-sm font-semibold text-[var(--fg)]">
                    {hoveredProject.name}
                  </p>
                  <p className="mt-1 font-mono-label text-[9px] uppercase tracking-[0.1em] text-[var(--muted-2)]">
                    {hoveredProject.category}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const filters: { id: "all" | Discipline; key: "all" | "uiux" | "logo" | "poster" | "motion" }[] = [
  { id: "all", key: "all" },
  { id: "poster", key: "poster" },
  { id: "uiux", key: "uiux" },
  { id: "logo", key: "logo" },
  { id: "motion", key: "motion" },
];

export function WorkSection() {
  const { t, locale } = useSite();
  const [filter, setFilter] = useState<"all" | Discipline>("all");
  const [view, setView] = useState<"gallery" | "index">("gallery");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<{ project: Project; index: number } | null>(null);

  const filtered = useMemo(() => {
    const graphicFirst: Record<Discipline, number> = { poster: 0, logo: 1, motion: 2, uiux: 3 };
    const base =
      filter !== "all"
        ? projects.filter((p) => p.discipline === filter)
        : [...projects].sort((a, b) => graphicFirst[a.discipline] - graphicFirst[b.discipline]);

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((p) =>
      `${p.name} ${p.category} ${p.tagline.id} ${p.tagline.en} ${p.tools.join(" ")} ${p.stack.join(" ")}`
        .toLowerCase()
        .includes(q)
    );
  }, [filter, query]);

  const resetFilters = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <section id="work" className="section-pad scroll-mt-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{t.work.label}</p>
            <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">
              {t.work.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{t.work.sub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-[220px] sm:flex-none">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-2)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === "id" ? "Cari karya..." : "Search work..."}
                aria-label={locale === "id" ? "Cari karya" : "Search work"}
                className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--bg-elev)] pl-9 pr-8 text-sm text-[var(--fg)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--accent)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[var(--muted-2)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elev)] p-1">
              <button
                onClick={() => setView("gallery")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  view === "gallery"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
                aria-pressed={view === "gallery"}
              >
                <LayoutGrid size={13} /> {t.work.gallery}
              </button>
              <button
                onClick={() => setView("index")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  view === "index"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
                aria-pressed={view === "index"}
              >
                <List size={13} /> {t.work.index}
              </button>
            </div>
          </div>
        </div>

        {/* Sliding pill filter bar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-elev)] p-1 scrollbar-hide">
            {filters.map((f) => {
              const active = filter === f.id;
              const count =
                f.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.discipline === f.id).length;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn("filter-tab", active && "text-[var(--bg)]")}
                  data-active={active}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[var(--fg)]"
                    />
                  )}
                  <span className={cn("relative z-10 flex items-center gap-2", active && "text-[var(--bg)]")}>
                    {t.work[f.key]}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono-label text-[10px]",
                        active
                          ? "bg-white/20 text-[var(--bg)]"
                          : "bg-[var(--bg-soft)] text-[var(--muted-2)]"
                      )}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono-label text-[11px] text-[var(--muted-2)]">
            {String(filtered.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}{" "}
            {locale === "id" ? "karya" : "entries"}
          </p>
        </div>

        <div className="mt-8">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elev)] px-6 py-16 text-center">
              <p className="font-display text-lg font-semibold text-[var(--fg)]">
                {locale === "id" ? "Tidak ada karya yang cocok" : "No matching projects"}
              </p>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                {locale === "id"
                  ? "Coba kata kunci lain atau reset filter untuk melihat semua karya."
                  : "Try another keyword or reset filters to browse all work."}
              </p>
              <button onClick={resetFilters} className="btn-secondary mt-5">
                <RotateCcw size={14} /> {locale === "id" ? "Reset filter" : "Reset filters"}
              </button>
            </div>
          ) : view === "gallery" ? (
            <motion.div layout className="grid gap-5 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <GalleryCard
                    key={p.slug}
                    project={p}
                    index={i}
                    onQuickView={() => setPreview({ project: p, index: i })}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <IndexView items={filtered} />
          )}
        </div>
      </div>

      <QuickPreviewModal
        project={preview?.project || null}
        index={preview?.index || 0}
        onClose={() => setPreview(null)}
      />
    </section>
  );
}
