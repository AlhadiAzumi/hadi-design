"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ArrowRight, LayoutGrid, List, Search, X, RotateCcw } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { projects, type Project, type Discipline } from "@/data/projects";
import { cn } from "@/lib/utils";

/* ---------- Interactive UI/UX previews ---------- */
function SakunodePreview() {
  const { locale } = useSite();
  const [mode, setMode] = useState<"expense" | "income">("expense");
  const data = mode === "expense" ? [42, 65, 38, 70, 54, 48] : [55, 48, 72, 60, 80, 66];
  const labels = locale === "id" ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const total = mode === "expense" ? "Rp 1.240k" : "Rp 2.800k";
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1.5">
        {(["expense", "income"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className="chip !px-3 !py-1 !text-[11px]"
            data-active={mode === m}
          >
            {m === "expense"
              ? locale === "id" ? "Keluar" : "Expense"
              : locale === "id" ? "Masuk" : "Income"}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3.5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] text-[var(--muted-2)]">
              {mode === "expense"
                ? locale === "id" ? "Pengeluaran minggu ini" : "Spent this week"
                : locale === "id" ? "Pemasukan minggu ini" : "Received this week"}
            </p>
            <p className="mt-0.5 font-display text-lg font-semibold text-[var(--fg)]">{total}</p>
          </div>
          <span className="font-mono-label text-[10px] text-[var(--muted-2)]">
            {mode === "expense" ? "outflow" : "inflow"}
          </span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-2">
          {data.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-full w-full items-end">
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    backgroundColor: mode === "expense" ? "#0f6fe6" : "#10b981",
                    opacity: 0.85,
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
  const { locale } = useSite();
  const [filter, setFilter] = useState<"all" | "lost" | "found">("all");
  const items = [
    { name: locale === "id" ? "Kartu Mahasiswa" : "Student ID Card", loc: locale === "id" ? "Perpustakaan" : "Library", status: "lost" as const },
    { name: locale === "id" ? "Payung Hitam" : "Black Umbrella", loc: locale === "id" ? "Parkiran A" : "Parking A", status: "found" as const },
    { name: locale === "id" ? "Flashdisk 32GB" : "USB Drive 32GB", loc: "Lab 2", status: "lost" as const },
  ];
  const labelFor = (s: "all" | "lost" | "found") =>
    locale === "id"
      ? s === "all" ? "Semua" : s === "lost" ? "Hilang" : "Ketemu"
      : s === "all" ? "All" : s === "lost" ? "Lost" : "Found";
  const visible = items.filter((it) => filter === "all" || it.status === filter);
  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-1.5">
        {(["all", "lost", "found"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className="chip !px-3 !py-1 !text-[11px]"
            data-active={filter === f}
          >
            {labelFor(f)}
          </button>
        ))}
      </div>
      <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]">
        {visible.map((it) => (
          <div key={it.name} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[var(--fg)]">{it.name}</p>
              <p className="text-[11px] text-[var(--muted-2)]">{it.loc}</p>
            </div>
            <span
              className={cn(
                "shrink-0 font-mono-label text-[10px] uppercase",
                it.status === "found" ? "text-[#059669] dark:text-[#34d399]" : "text-[var(--accent)]"
              )}
            >
              {labelFor(it.status)}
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
    { name: "Lavender", bg: "#F4EEFF", ink: "#2E1F47", accent: "#7A63B8", msg: "you make hard days feel lighter. keep going." },
    { name: "Sky", bg: "#EAF4FF", ink: "#12304D", accent: "#0F6FE6", msg: "proud of you for showing up today, quietly." },
    { name: "Mint", bg: "#ECFCF5", ink: "#163B2E", accent: "#0E9F6E", msg: "your work matters more than you think." },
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
      <div className="rounded-xl p-4 transition-colors duration-300" style={{ backgroundColor: th.bg }}>
        <div className="mx-auto max-w-[260px] rounded-xl bg-white p-4 shadow-sm">
          <span className="font-mono-label text-[9px] uppercase tracking-[0.14em]" style={{ color: th.accent }}>
            anonymous
          </span>
          <p className="mt-3 text-[15px] leading-6" style={{ color: th.ink }}>
            &ldquo;{th.msg}&rdquo;
          </p>
          <p className="mt-4 font-mono-label text-[10px]" style={{ color: `${th.ink}75` }}>
            pseudonym.site
          </p>
        </div>
      </div>
    </div>
  );
}

function DataLearnersPreview() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const modules = [
    { name: "Web Programming", tag: "W06" },
    { name: "Data Structures", tag: "W06" },
    { name: "Database Systems", tag: "W05" },
    { name: "UI/UX Basics", tag: "W04" },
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
              "rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]",
              view === "grid" ? "p-3" : "flex items-center justify-between px-3.5 py-2.5"
            )}
          >
            <p className={cn("truncate font-medium text-[var(--fg)]", view === "grid" ? "text-xs" : "text-sm")}>
              {m.name}
            </p>
            <span className={cn("font-mono-label text-[9px] text-[var(--muted-2)]", view === "grid" ? "mt-2 block" : "")}>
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
    <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-soft)] p-8">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elev)] sm:h-32 sm:w-32">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[var(--fg)]">
          <path d="M7 3h7l3 3v15H7z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M14 3v3h3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 12l1.5 1.5L14 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 17h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span
          className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-[var(--bg-soft)]"
          style={{ backgroundColor: project.accent }}
        />
      </div>
      <p className="mt-5 text-sm font-medium text-[var(--fg)]">{project.name}</p>
      <p className="mt-0.5 font-mono-label text-[10px] text-[var(--muted-2)]">mark study</p>
    </div>
  );
}

function PosterPlate({ project, index }: { project: Project; index: number }) {
  const { locale } = useSite();
  const slide = project.slides?.[0];
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white sm:p-6"
      style={{ backgroundColor: slide?.tone || project.accent }}
    >
      <div className="flex items-center justify-between gap-3 text-[11px] text-white/75">
        <span>{project.year}</span>
        <span className="font-mono-label text-[10px]">{project.aspect}</span>
      </div>
      <div className="my-4">
        <span className="font-mono-label text-xs text-white/65">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="mt-2 max-w-[260px] font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-3xl">
          {project.name}
        </p>
        <p className="mt-2 max-w-[220px] text-xs leading-5 text-white/75">
          {slide?.note[locale] || project.category}
        </p>
      </div>
      <div className="flex items-end justify-between border-t border-white/25 pt-3 text-[11px] text-white/80">
        <span>{project.category.split("/")[0].trim()}</span>
        <span>{locale === "id" ? "Ganti artwork" : "Artwork slot"}</span>
      </div>
    </div>
  );
}

function MotionPlate({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-white"
      style={{ backgroundColor: "#141820" }}
    >
      <div className="flex items-center justify-between text-[11px] text-white/55">
        <span>MP4</span>
        <span className="font-mono-label text-[10px]">{project.aspect}</span>
      </div>
      <div className="flex flex-1 items-center justify-center py-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-transform duration-300 group-hover:scale-105">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5l11 7-11 7z" />
          </svg>
        </div>
      </div>
      <div>
        <p className="font-display text-xl font-semibold tracking-tight">{project.name}</p>
        <p className="mt-0.5 text-xs text-white/55">Promo sequence</p>
      </div>
    </div>
  );
}

function disciplineLabel(d: Discipline, locale: string) {
  const map: Record<Discipline, { en: string; id: string }> = {
    uiux: { en: "UI/UX & Web", id: "UI/UX & Web" },
    logo: { en: "Logo & Brand", id: "Logo & Brand" },
    poster: { en: "Poster & Event", id: "Poster & Event" },
    motion: { en: "Motion", id: "Motion" },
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
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
        >
          <button
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            aria-label="Close preview"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-[740px] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--muted-2)]">
                  {disciplineLabel(project.discipline, locale)} · {project.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  {project.name}
                </h3>
              </div>
              <button onClick={onClose} className="icon-btn shrink-0" aria-label="Close preview">
                <X size={15} />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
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

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{project.description[locale]}</p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    {t.work.live} <ArrowUpRight size={14} />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    <GithubIcon width={13} height={13} /> {t.work.repo}
                  </a>
                )}
              </div>
              <Link href={`/work/${project.slug}`} onClick={onClose} className="btn-primary !py-2.5">
                {locale === "id" ? "Buka detail" : "Open case study"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Project visual ---------- */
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
          className="relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl bg-[var(--bg-soft)]"
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      );
    }
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]/70 p-3.5">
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
      aria-label={`${locale === "id" ? "Pratinjau" : "Preview"} ${project.name}`}
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-2xl bg-[var(--bg-soft)] transition-transform duration-300 group-hover:-translate-y-0.5",
        aspectClass
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : project.discipline === "logo" ? (
        <LogoPlate project={project} />
      ) : project.discipline === "motion" ? (
        <MotionPlate project={project} />
      ) : (
        <PosterPlate project={project} index={index} />
      )}
    </div>
  );
}

/* ---------- Editorial gallery card (no heavy box wrapper!) ---------- */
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
  const spanClass =
    project.aspect === "4:5" || project.aspect === "1:1" ? "md:col-span-4" : "md:col-span-6";

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group flex flex-col", spanClass)}
    >
      <ProjectVisual project={project} index={index} onQuickView={onQuickView} />

      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-xl">
            <Link href={`/work/${project.slug}`} className="transition-colors hover:text-[var(--accent)]">
              {project.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm leading-6 text-[var(--muted)]">{project.tagline[locale]}</p>
        </div>
        <span className="mt-1 shrink-0 font-mono-label text-[11px] text-[var(--muted-2)]">
          {project.year}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1 text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
        >
          {t.work.caseStudy}
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            {t.work.live} <ArrowUpRight size={12} />
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            {t.work.repo}
          </a>
        )}
      </div>
    </motion.article>
  );
}

/* ---------- Minimal index ledger ---------- */
function IndexView({ items }: { items: Project[] }) {
  const { t, locale } = useSite();
  const router = useRouter();
  const [hovered, setHovered] = useState<{ slug: string; x: number; y: number } | null>(null);
  const hoveredProject = items.find((p) => p.slug === hovered?.slug);

  const previewLeft =
    typeof window !== "undefined" && hovered
      ? Math.min(Math.max(16, hovered.x + 20), window.innerWidth - 224)
      : 0;
  const previewTop =
    typeof window !== "undefined" && hovered
      ? Math.min(Math.max(16, hovered.y - 110), window.innerHeight - 240)
      : 0;

  return (
    <div className="relative overflow-x-auto">
      <table className="ledger min-w-[680px]">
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
                <span className="font-medium text-[var(--fg)]">{p.name}</span>
              </td>
              <td>{disciplineLabel(p.discipline, locale)}</td>
              <td className="font-mono-label text-[11px]">{p.year}</td>
              <td>{p.tools.slice(0, 3).join(", ")}</td>
              <td>{p.scope[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {hovered && hoveredProject && (
        <div
          className="pointer-events-none fixed z-50 hidden lg:block"
          style={{ left: previewLeft, top: previewTop }}
        >
          <div className="w-[200px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-2 shadow-xl">
            <div
              className={cn(
                "overflow-hidden rounded-lg bg-[var(--bg-soft)]",
                hoveredProject.aspect === "4:5"
                  ? "aspect-[4/5]"
                  : hoveredProject.aspect === "1:1"
                  ? "aspect-square"
                  : "aspect-[16/10]"
              )}
            >
              {hoveredProject.image ? (
                <Image src={hoveredProject.image} alt={hoveredProject.name} width={200} height={160} className="h-full w-full object-cover" />
              ) : hoveredProject.discipline === "logo" ? (
                <LogoPlate project={hoveredProject} />
              ) : hoveredProject.discipline === "motion" ? (
                <MotionPlate project={hoveredProject} />
              ) : hoveredProject.discipline === "poster" ? (
                <PosterPlate project={hoveredProject} index={items.indexOf(hoveredProject)} />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <p className="font-display text-sm font-semibold text-[var(--fg)]">{hoveredProject.name}</p>
                  <p className="mt-1 text-[11px] text-[var(--muted-2)]">{hoveredProject.category}</p>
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
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
              {t.work.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">{t.work.sub}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-[200px] sm:flex-none">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-2)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === "id" ? "Cari..." : "Search..."}
                aria-label={locale === "id" ? "Cari karya" : "Search work"}
                className="h-9 w-full rounded-full border border-[var(--border)] bg-[var(--bg-elev)] pl-8 pr-7 text-sm text-[var(--fg)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--fg)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-2)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elev)] p-0.5">
              <button
                onClick={() => setView("gallery")}
                aria-label={t.work.gallery}
                title={t.work.gallery}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
                  view === "gallery" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
                aria-pressed={view === "gallery"}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                onClick={() => setView("index")}
                aria-label={t.work.index}
                title={t.work.index}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
                  view === "index" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
                aria-pressed={view === "index"}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Clean underline tabs */}
        <div className="mt-8 flex items-end justify-between gap-4 border-b border-[var(--border)]">
          <div className="flex gap-6 overflow-x-auto scrollbar-hide">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className="filter-tab"
                  data-active={active}
                >
                  {t.work[f.key]}
                  {active && (
                    <motion.span
                      layoutId="work-filter-line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[var(--fg)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="hidden pb-2.5 font-mono-label text-[11px] text-[var(--muted-2)] sm:inline">
            {filtered.length}
          </span>
        </div>

        <div className="mt-10">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="font-display text-lg font-medium text-[var(--fg)]">
                {locale === "id" ? "Tidak ada yang cocok." : "No matching projects."}
              </p>
              <button onClick={resetFilters} className="btn-secondary mt-4 !py-2">
                <RotateCcw size={13} /> {locale === "id" ? "Reset" : "Reset"}
              </button>
            </div>
          ) : view === "gallery" ? (
            <motion.div layout className="grid gap-x-6 gap-y-12 md:grid-cols-12">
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
