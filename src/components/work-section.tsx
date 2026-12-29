"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ArrowRight, LayoutGrid, List } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { projects, type Project, type Discipline } from "@/data/projects";
import { cn } from "@/lib/utils";

/* ---------- Mini previews (kept for UI/UX) ---------- */
function SakunodePreview() {
  const [mode, setMode] = useState<"expense" | "income">("expense");
  const data = mode === "expense" ? [42, 65, 38, 70, 54, 48] : [55, 48, 72, 60, 80, 66];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const total = mode === "expense" ? "Rp 1.240k" : "Rp 2.800k";
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {(["expense", "income"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className="chip !px-2.5 !py-1 !text-[10px]" data-active={mode === m}>{m === "expense" ? "Expense" : "Income"}</button>
          ))}
        </div>
        <span className="font-mono-label text-[10px] text-[var(--muted-2)]">sample</span>
      </div>
      <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{mode === "expense" ? "Spent this week" : "Received this week"}</p>
            <p className="mt-1 font-display text-lg font-semibold text-[var(--fg)]">{total}</p>
          </div>
          <span className={cn("rounded-[3px] px-2 py-0.5 font-mono-label text-[9px]", mode === "expense" ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "bg-[#2E7D5B]/10 text-[#2E7D5B]")}>{mode === "expense" ? "outflow" : "inflow"}</span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-1.5">
          {data.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-full w-full items-end">
                <div className="w-full rounded-t-[2px] transition-all duration-500" style={{ height: `${h}%`, background: mode === "expense" ? "linear-gradient(180deg,#C8431D,#C8431D40)" : "linear-gradient(180deg,#2E7D5B,#2E7D5B40)" }} />
              </div>
              <span className="font-mono-label text-[8px] text-[var(--muted-2)]">{labels[i]}</span>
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
    { name: "Student ID Card", loc: "Library", status: "lost" as const, color: "#2F6FB0" },
    { name: "Black Umbrella", loc: "Parking A", status: "found" as const, color: "#2E7D5B" },
    { name: "USB Drive 32GB", loc: "Lab 2", status: "lost" as const, color: "#2F6FB0" },
  ];
  const visible = items.filter((it) => filter === "all" || it.status === filter);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">
        {(["all", "lost", "found"] as const).map((f) => (<button key={f} onClick={() => setFilter(f)} className="chip !px-2.5 !py-1 !text-[10px] capitalize" data-active={filter === f}>{f}</button>))}
      </div>
      <div className="space-y-2">
        {visible.map((it) => (
          <div key={it.name} className="flex items-center justify-between gap-3 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] font-mono-label text-[10px]" style={{ backgroundColor: `${it.color}14`, color: it.color, border: `1px solid ${it.color}30` }}>{it.status === "lost" ? "?" : "✓"}</span>
              <div className="min-w-0"><p className="truncate text-sm font-medium text-[var(--fg)]">{it.name}</p><p className="text-[11px] text-[var(--muted-2)]">{it.loc}</p></div>
            </div>
            <span className="shrink-0 rounded-[3px] px-2 py-0.5 font-mono-label text-[9px] uppercase tracking-wide" style={{ backgroundColor: `${it.color}14`, color: it.color }}>{it.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function PseudonymPreview() {
  const [themeIdx, setThemeIdx] = useState(0);
  const themes = [
    { name: "Lavender", bg: "#F6F1FF", card: "#FFFFFF", ink: "#2E1F47", accent: "#7A63B8", msg: "you make hard days feel lighter. keep going." },
    { name: "Peach", bg: "#FFF6F1", card: "#FFFFFF", ink: "#4A2A1F", accent: "#C86A4A", msg: "proud of you for showing up today, quietly." },
    { name: "Mint", bg: "#F1FBF7", card: "#FFFFFF", ink: "#163B2E", accent: "#2E7D5B", msg: "your work matters more than you think." },
  ];
  const th = themes[themeIdx];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">{themes.map((t, i) => (<button key={t.name} onClick={() => setThemeIdx(i)} className="chip !px-2.5 !py-1 !text-[10px]" data-active={themeIdx === i}>{t.name}</button>))}</div>
      <div className="rounded-[4px] border p-4 transition-colors duration-300" style={{ backgroundColor: th.bg, borderColor: `${th.accent}40` }}>
        <div className="mx-auto max-w-[260px] rounded-[4px] border p-4 transition-colors duration-300" style={{ backgroundColor: th.card, borderColor: `${th.accent}35` }}>
          <div className="flex items-center justify-between gap-2"><span className="font-mono-label text-[9px] uppercase tracking-[0.16em]" style={{ color: th.accent }}>anonymous</span><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: th.accent }} /></div>
          <p className="mt-4 font-display text-[15px] leading-6" style={{ color: th.ink }}>&ldquo;{th.msg}&rdquo;</p>
          <div className="mt-5 flex items-center justify-between"><span className="font-mono-label text-[9px]" style={{ color: `${th.ink}80` }}>pseudonym.site</span><span className="rounded-[3px] px-2 py-1 font-mono-label text-[9px]" style={{ backgroundColor: `${th.accent}14`, color: th.accent }}>{th.name}</span></div>
        </div>
      </div>
    </div>
  );
}
function DataLearnersPreview() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const modules = [
    { name: "Web Programming", tag: "W06", dot: "#2E7DA6" },
    { name: "Data Structures", tag: "W06", dot: "#8FB339" },
    { name: "Database Systems", tag: "W05", dot: "#C86A4A" },
    { name: "UI/UX Basics", tag: "W04", dot: "#D4A03A" },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">{(["grid", "list"] as const).map((v) => (<button key={v} onClick={() => setView(v)} className="chip !px-2.5 !py-1 !text-[10px] capitalize" data-active={view === v}>{v}</button>))}</div>
      <div className={cn(view === "grid" ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2")}>
        {modules.map((m) => (
          <div key={m.name} className={cn("rounded-[4px] border border-[var(--border)] bg-[var(--bg)]", view === "grid" ? "p-3" : "flex items-center justify-between px-3 py-2.5")}>
            <div className="flex items-center gap-2.5 min-w-0"><span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: m.dot }} /><p className={cn("truncate font-medium text-[var(--fg)]", view === "grid" ? "text-xs" : "text-sm")}>{m.name}</p></div>
            <span className={cn("font-mono-label text-[9px] text-[var(--muted-2)]", view === "grid" ? "mt-3 block" : "")}>{m.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function PreviewFor({ slug }: { slug: string }) {
  switch (slug) {
    case "sakunode": return <SakunodePreview />;
    case "campus-lost-found": return <LostFoundPreview />;
    case "pseudonym": return <PseudonymPreview />;
    case "datalearners": return <DataLearnersPreview />;
    default: return null;
  }
}

/* ---------- Graphic plates ---------- */
function LogoPlate({ project }: { project: Project }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8" style={{ background: `linear-gradient(180deg, ${project.accent}10, transparent)` }}>
      <div className="relative flex h-28 w-28 items-center justify-center rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-elev)] shadow-[0_0_0_1px_var(--border)] sm:h-32 sm:w-32">
        <div className="absolute inset-3 rounded-[14px] border border-dashed border-[var(--border-strong)] opacity-70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="54" height="54" viewBox="0 0 24 24" fill="none" className="text-[var(--fg)]">
            <path d="M7 3h7l3 3v15H7z" stroke="currentColor" strokeWidth="1.4" />
            <path d="M14 3v3h3" stroke="currentColor" strokeWidth="1.4" />
            <path d="M9 12l1.5 1.5L14 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 17h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
        <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full border border-[var(--bg-elev)]" style={{ backgroundColor: project.accent }} />
      </div>
      <p className="mt-6 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--muted-2)]">Scan Pilgan / mark study</p>
      <p className="mt-2 text-center font-display text-lg font-semibold tracking-tight text-[var(--fg)]">Logo mark</p>
    </div>
  );
}

function PosterPlate({ project, index }: { project: Project; index: number }) {
  const { locale } = useSite();
  const slide = project.slides?.[0];
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-[#fff7e7] sm:p-7" style={{ background: `linear-gradient(145deg, ${slide?.tone || project.accent} 0%, ${project.accent} 48%, #182d40 100%)` }}>
      <div aria-hidden="true" className="absolute -right-[22%] top-[12%] aspect-square w-[68%] rounded-full border border-white/30 bg-[#b8eb55]/80" />
      <div aria-hidden="true" className="absolute -bottom-[28%] -left-[10%] aspect-square w-[75%] rounded-full border border-white/35" />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.14em] text-white/85">{locale === "id" ? "Ganti dengan karya final" : "Replace with final artwork"}</span>
        <span className="font-mono-label text-[9px] text-white/70">{project.aspect}</span>
      </div>
      <div className="relative z-10 my-6">
        <span className="font-serif-display text-6xl leading-none text-white/90 sm:text-7xl">{String(index + 1).padStart(2, "0")}</span>
        <p className="mt-4 max-w-[260px] font-serif-display text-3xl leading-[0.95] tracking-[-0.025em] sm:text-4xl">{project.name}</p>
        <p className="mt-3 max-w-[240px] text-xs leading-5 text-white/80">{slide?.note[locale] || project.category}</p>
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/40 pt-3">
        <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.12em]">{project.category.split("/")[0].trim()}</span>
        <span className="font-mono-label text-[9px] uppercase tracking-[0.12em]">Poster / Event</span>
      </div>
    </div>
  );
}

function MotionPlate({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5" style={{ background: `linear-gradient(135deg, ${project.accent}22 0%, #1a1a18 100%)` }}>
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-white/55">Motion / MP4</span>
        <span className="font-mono-label text-[10px] text-white/45">{project.aspect}</span>
      </div>
      <div className="flex flex-1 items-center justify-center py-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z" /></svg>
        </div>
      </div>
      <div>
        <p className="font-display text-xl font-semibold tracking-tight text-white">{project.name}</p>
        <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-white/55">Promo sequence / loop-ready</p>
      </div>
    </div>
  );
}

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  if (project.discipline === "uiux") {
      if (project.image) {
        return (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[var(--bg-soft)]">
            <Image src={project.image} alt={project.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        );
      }
    return (
      <div className="rounded-[4px] border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-elev)_60%,var(--bg))] p-3">
        <PreviewFor slug={project.slug} />
      </div>
    );
  }
  const aspectClass = project.aspect === "1:1" ? "aspect-square" : project.aspect === "4:5" ? "aspect-[4/5]" : project.aspect === "16:9" ? "aspect-video" : "aspect-[16/10]";
  return (
      <div className={cn("group/visual relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]", aspectClass)}>
        {project.image ? (
          <Image src={project.image} alt={project.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover/visual:scale-[1.03]" />
        ) : project.discipline === "logo" ? <LogoPlate project={project} /> : project.discipline === "motion" ? <MotionPlate project={project} /> : <PosterPlate project={project} index={index} />}
    </div>
  );
}

/* ---------- Gallery card ---------- */
function GalleryCard({ project, index }: { project: Project; index: number }) {
  const { t, locale } = useSite();
  const reduce = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");
  const spanClass = project.aspect === "4:5" || project.aspect === "1:1" ? "md:col-span-4" : "md:col-span-6";
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.04 }}
      className={cn("group flex flex-col", spanClass)}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{num}</span>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)] truncate">{project.category}</span>
        </div>
        <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{project.year}</span>
      </div>

      <ProjectVisual project={project} index={index} />

      <div className="mt-4 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div className="min-w-0">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">{t.work.plate} {num} / {disciplineLabel(project.discipline, locale)}</p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--fg)] sm:text-2xl">{project.name}</h3>
          <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{project.tagline[locale]}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]">
          {t.work.caseStudy}
          <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]">
            {t.work.live} <ArrowUpRight size={13} />
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]">
            <GithubIcon width={13} height={13} /> {t.work.repo}
          </a>
        )}
      </div>
    </motion.article>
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

function IndexView({ items }: { items: Project[] }) {
  const { t, locale } = useSite();
  const router = useRouter();
  const [hovered, setHovered] = useState<{ slug: string; x: number; y: number } | null>(null);
  const hoveredProject = items.find((p) => p.slug === hovered?.slug);

  return (
    <div className="relative overflow-x-auto">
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
              className="group cursor-pointer"
              onMouseEnter={(e) => setHovered({ slug: p.slug, x: e.clientX, y: e.clientY })}
              onMouseMove={(e) => setHovered({ slug: p.slug, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHovered(null)}
              onClick={() => router.push(`/work/${p.slug}`)}
            >
              <td className="num">{String(i + 1).padStart(2, "0")}</td>
              <td>
                <div className="flex items-center gap-3">
                  <span className="font-medium text-[var(--fg)]">{p.name}</span>
                  <ArrowUpRight size={13} className="text-[var(--muted-2)] opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </td>
              <td><span className="font-mono-label text-[11px] text-[var(--muted)]">{disciplineLabel(p.discipline, locale)}</span></td>
              <td className="font-mono-label text-[11px]">{p.year}</td>
              <td><span className="text-[13px]">{p.tools.slice(0, 3).join(", ")}</span></td>
              <td><span className="text-[13px]">{p.scope[locale]}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      {hovered && hoveredProject && (
        <div className="pointer-events-none fixed z-50 hidden lg:block" style={{ left: Math.min(hovered.x + 18, (typeof window !== 'undefined' ? window.innerWidth : 1200) - 240), top: hovered.y - 90 }}>
          <div className="w-[200px] overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--bg-elev)] p-3 shadow-sm">
            <div className={cn("overflow-hidden rounded-[3px] border border-[var(--border)] bg-[var(--bg-soft)]", hoveredProject.aspect === "4:5" ? "aspect-[4/5]" : hoveredProject.aspect === "1:1" ? "aspect-square" : "aspect-[16/10]")}>
              {hoveredProject.discipline === "logo" ? <LogoPlate project={hoveredProject} /> : hoveredProject.discipline === "motion" ? <MotionPlate project={hoveredProject} /> : hoveredProject.discipline === "poster" ? <PosterPlate project={hoveredProject} index={0} /> : (
                <div className="flex h-full w-full items-center justify-center p-4">
                  <div className="text-center">
                    <div className="mx-auto mb-3 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hoveredProject.accent }} />
                    <p className="font-display text-sm font-semibold text-[var(--fg)]">{hoveredProject.name}</p>
                    <p className="mt-1 font-mono-label text-[9px] uppercase tracking-[0.1em] text-[var(--muted-2)]">{hoveredProject.category}</p>
                  </div>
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
  { id: "uiux", key: "uiux" },
  { id: "logo", key: "logo" },
  { id: "poster", key: "poster" },
  { id: "motion", key: "motion" },
];

export function WorkSection() {
  const { t } = useSite();
  const [filter, setFilter] = useState<"all" | Discipline>("all");
  const [view, setView] = useState<"gallery" | "index">("gallery");

  const filtered = useMemo(() => {
    if (filter !== "all") return projects.filter((p) => p.discipline === filter);

    const graphicFirst: Record<Discipline, number> = { poster: 0, logo: 1, motion: 2, uiux: 3 };
    return [...projects].sort((a, b) => graphicFirst[a.discipline] - graphicFirst[b.discipline]);
  }, [filter]);

  return (
    <section id="work" className="section-pad scroll-mt-20 border-t border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{t.work.label}</p>
            <h2 className="mt-5 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">{t.work.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{t.work.sub}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-[4px] border border-[var(--border)] p-0.5">
              <button onClick={() => setView("gallery")} className={cn("inline-flex items-center gap-2 rounded-[3px] px-3 py-2 font-mono-label text-[10px] uppercase tracking-[0.08em] transition-colors", view === "gallery" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]")} aria-pressed={view === "gallery"}>
                <LayoutGrid size={13} /> {t.work.gallery}
              </button>
              <button onClick={() => setView("index")} className={cn("inline-flex items-center gap-2 rounded-[3px] px-3 py-2 font-mono-label text-[10px] uppercase tracking-[0.08em] transition-colors", view === "index" ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--fg)]")} aria-pressed={view === "index"}>
                <List size={13} /> {t.work.index}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-b border-[var(--border)] pb-0 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex gap-5 overflow-x-auto scrollbar-hide">
            {filters.map((f) => (
              <button key={f.id} onClick={() => setFilter(f.id)} className="filter-tab" data-active={filter === f.id}>
                {t.work[f.key]}
                <span className="ml-2 font-mono-label text-[10px] text-[var(--muted-2)]">{f.id === "all" ? projects.length : projects.filter((p) => p.discipline === f.id).length}</span>
              </button>
            ))}
          </div>
          <p className="pb-3 font-mono-label text-[10px] tracking-[0.12em] text-[var(--muted-2)] uppercase">{String(filtered.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} entries</p>
        </div>

        <div className="mt-10">
          {view === "gallery" ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
              {filtered.map((p, i) => <GalleryCard key={p.slug} project={p} index={i} />)}
            </div>
          ) : (
            <IndexView items={filtered} />
          )}
        </div>
      </div>
    </section>
  );
}
