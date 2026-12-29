"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Copy, Check, GripVertical, ExternalLink, X, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/icons";

function TokenPanel({ project }: { project: Project }) {
  const { t, locale, toast } = useSite();
  const [copied, setCopied] = useState<string | null>(null);
  if (!project.tokens?.length) return null;
  const copy = async (hex: string) => { await navigator.clipboard.writeText(hex); setCopied(hex); toast(`${hex} ${t.caseStudy.copied.toLowerCase()}`); setTimeout(() => setCopied(null), 1400); };
  return (
    <div className="surface rounded-[6px] p-5 sm:p-6">
      <div>
        <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.tokens}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">{t.caseStudy.tokensSub}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.tokens.map((tok) => (
          <button key={tok.hex + tok.name} onClick={() => copy(tok.hex)} className="group rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-2 text-left transition-colors hover:border-[var(--border-strong)]">
            <div className="relative h-20 w-full rounded-[3px] border border-[var(--border)]" style={{ backgroundColor: tok.hex }}>
              <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-[3px] bg-black/20 text-white">
                {copied === tok.hex ? <Check size={12} /> : <Copy size={12} />}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[var(--fg)]">{tok.name}</p>
            <p className="mt-0.5 font-mono-label text-[10px] text-[var(--muted-2)]">{tok.hex}</p>
            <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">{tok.role[locale]}</p>
          </button>
        ))}
      </div>
      {project.typeScale?.length ? (
        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{t.caseStudy.typeScale}</p>
          <div className="mt-4 space-y-4">
            {project.typeScale.map((type) => (
              <div key={type.label} className="flex flex-col gap-2 border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">{type.label}</p>
                  <p className="mt-2 truncate text-[var(--fg)]" style={{ fontSize: type.size, fontWeight: type.weight, lineHeight: 1.2, fontFamily: type.label === "Label" || type.label === "Badge" ? "var(--font-mono), monospace" : "var(--font-display), sans-serif" }}>{type.sample}</p>
                </div>
                <p className="shrink-0 font-mono-label text-[10px] text-[var(--muted-2)]">{type.size} / {type.weight}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function WireframeMock({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 bg-[#EFECE4] p-4 sm:p-6">
      <div className="flex h-full flex-col rounded-[4px] border border-dashed border-[#C9C4B8] bg-[#FCFBF8] p-4">
        <div className="flex items-center justify-between border-b border-dashed border-[#DDD9CE] pb-3">
          <div className="h-3 w-20 rounded-[2px] bg-[#D6D2C8]" />
          <div className="flex gap-2"><div className="h-3 w-10 rounded-[2px] bg-[#E3DFD5]" /><div className="h-3 w-10 rounded-[2px] bg-[#E3DFD5]" /><div className="h-3 w-10 rounded-[2px] bg-[#E3DFD5]" /></div>
        </div>
        <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <div className="h-4 w-24 rounded-[2px] bg-[#D6D2C8]" />
            <div className="h-7 w-3/4 rounded-[2px] bg-[#D6D2C8]" />
            <div className="h-7 w-2/3 rounded-[2px] bg-[#E3DFD5]" />
            <div className="h-3 w-full rounded-[2px] bg-[#E3DFD5]" />
            <div className="h-3 w-5/6 rounded-[2px] bg-[#E3DFD5]" />
            <div className="mt-4 flex gap-2"><div className="h-8 w-24 rounded-[3px] border border-[#C9C4B8] bg-[#F6F5F0]" /><div className="h-8 w-24 rounded-[3px] border border-dashed border-[#C9C4B8]" /></div>
          </div>
          <div className="rounded-[4px] border border-dashed border-[#C9C4B8] bg-[#F6F5F0] p-3">
            <div className="mb-3 flex gap-2"><div className="h-5 w-16 rounded-[2px] bg-[#E3DFD5]" /><div className="h-5 w-16 rounded-[2px] bg-[#E3DFD5]" /></div>
            <div className="space-y-2"><div className="h-10 rounded-[3px] bg-[#ECE8DF]" /><div className="h-10 rounded-[3px] bg-[#ECE8DF]" /><div className="h-10 rounded-[3px] bg-[#ECE8DF]" /></div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between"><p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#7A766E]">{project.name} / wireframe</p><div className="h-3 w-16 rounded-[2px] bg-[#E3DFD5]" /></div>
      </div>
    </div>
  );
}
function FinalMock({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 p-4 sm:p-6" style={{ background: `linear-gradient(160deg, ${project.accent}22 0%, #141413 55%, #1A1A18 100%)` }}>
      <div className="flex h-full flex-col rounded-[4px] border border-white/10 bg-[#1A1A18]/92 p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2"><span className="h-5 w-5 rounded-[3px]" style={{ backgroundColor: project.accent }} /><span className="font-display text-sm font-semibold text-[#F2F0EA]">{project.name}</span></div>
          <div className="flex items-center gap-2"><span className="hidden rounded-[3px] border border-white/10 px-2 py-1 font-mono-label text-[8px] text-white/50 sm:inline">Overview</span><span className="rounded-[3px] px-2 py-1 font-mono-label text-[8px]" style={{ backgroundColor: `${project.accent}25`, color: "#F2F0EA" }}>Live</span></div>
        </div>
        <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <p className="font-mono-label text-[9px] uppercase tracking-[0.14em]" style={{ color: project.accent }}>{project.category}</p>
            <p className="font-display text-xl font-semibold leading-tight text-[#F2F0EA] sm:text-2xl">{project.tagline.en}</p>
            <p className="max-w-sm text-xs leading-5 text-white/55">A focused interface built around clarity, speed, and a calm visual rhythm.</p>
            <div className="mt-4 flex gap-2"><span className="rounded-[3px] px-3 py-2 font-mono-label text-[9px] font-medium text-[#141413]" style={{ backgroundColor: "#F2F0EA" }}>Explore</span><span className="rounded-[3px] border border-white/15 px-3 py-2 font-mono-label text-[9px] text-white/80">Learn more</span></div>
          </div>
          <div className="rounded-[4px] border border-white/10 bg-black/20 p-3">
            <div className="mb-3 flex items-center justify-between"><span className="font-mono-label text-[8px] uppercase tracking-[0.12em] text-white/40">Activity</span><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} /></div>
            <div className="flex h-24 items-end gap-1.5">{[35,55,42,72,58,80,64].map((h,i)=>(<div key={i} className="flex-1 rounded-t-[2px]" style={{height:`${h}%`, background:`linear-gradient(180deg, ${project.accent}, ${project.accent}30)`}} />))}</div>
            <div className="mt-3 grid grid-cols-3 gap-2">{[{k:"Status",v:"Active"},{k:"Flow",v:"Clear"},{k:"UI",v:"Polished"}].map((s)=>(<div key={s.k} className="rounded-[3px] border border-white/10 bg-white/5 px-2 py-2"><p className="font-mono-label text-[7px] uppercase tracking-[0.1em] text-white/35">{s.k}</p><p className="mt-1 font-mono-label text-[9px] text-white/85">{s.v}</p></div>))}</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between"><p className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-white/30">{project.name} / final ui</p><div className="flex gap-1">{(project.tokens||[]).slice(0,4).map((tok)=>(<span key={tok.hex} className="h-3 w-3 rounded-full border border-white/20" style={{backgroundColor:tok.hex}} />))}</div></div>
      </div>
    </div>
  );
}
function BeforeAfter({ project }: { project: Project }) {
  const { t } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);
  const update = useCallback((clientX: number) => { const el = containerRef.current; if (!el) return; const rect = el.getBoundingClientRect(); const next = ((clientX - rect.left) / rect.width) * 100; setPos(Math.min(92, Math.max(8, next))); }, []);
  useEffect(() => { const onMove = (e: PointerEvent) => { if (dragging.current) update(e.clientX); }; const onUp = () => { dragging.current = false; }; window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); }; }, [update]);
  return (
    <div className="surface rounded-[6px] p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.compare}</p><p className="mt-2 text-sm text-[var(--muted)]">{t.caseStudy.compareSub}</p></div>
        <div className="flex items-center gap-3 font-mono-label text-[10px] text-[var(--muted-2)]"><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#a1a1aa]" />{t.caseStudy.before}</span><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />{t.caseStudy.after}</span></div>
      </div>
      <div ref={containerRef} className="relative mt-5 aspect-[16/10] w-full select-none overflow-hidden rounded-[4px] border border-[var(--border)] sm:aspect-[16/9]" onPointerDown={(e) => { dragging.current = true; update(e.clientX); (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); }}>
        <FinalMock project={project} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><WireframeMock project={project} /></div>
        <div className="absolute top-0 bottom-0 z-10" style={{ left: `${pos}%` }}>
          <div className="absolute top-0 bottom-0 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.2)]" />
          <button type="button" aria-label="Drag to compare" className="absolute top-1/2 left-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#141413] text-white shadow-lg" onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(8, p - 2)); if (e.key === "ArrowRight") setPos((p) => Math.min(92, p + 2)); }}><GripVertical size={16} /></button>
        </div>
        <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-[3px] bg-black/55 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.12em] text-white/85">{t.caseStudy.before}</div>
        <div className="pointer-events-none absolute right-3 top-3 z-10 rounded-[3px] px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.12em] text-[#F6F5F0]" style={{ backgroundColor: project.accent }}>{t.caseStudy.after}</div>
      </div>
    </div>
  );
}

function ScanMark({ size = 96, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 4.5h7l3 3V19.5H7z" stroke={color} strokeWidth="1.2" />
      <path d="M14 4.5v3h3" stroke={color} strokeWidth="1.2" />
      <path d="M9 12l1.6 1.6L14.2 10" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16.5h6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M5.5 8V6.5A1 1 0 0 1 6.5 5.5H8M16 5.5h1.5A1 1 0 0 1 18.5 6.5V8M18.5 16v1.5a1 1 0 0 1-1 1H16M8 18.5H6.5a1 1 0 0 1-1-1V16" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
function MarkInspector({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const [surface, setSurface] = useState<"paper" | "ink" | "accent">("paper");
  const [grid, setGrid] = useState(true);
  const surfaces = {
    paper: { bg: "#F6F5F0", fg: "#171614", label: "Paper" },
    ink: { bg: "#171614", fg: "#F2F0EA", label: "Ink" },
    accent: { bg: "#C8431D", fg: "#F6F5F0", label: "Accent" },
  } as const;
  const s = surfaces[surface];
  return (
    <div className="surface rounded-[6px] p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.markInspector}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{t.caseStudy.markInspectorSub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["paper", "ink", "accent"] as const).map((k) => (<button key={k} onClick={() => setSurface(k)} className="chip" data-active={surface === k}>{surfaces[k].label}</button>))}
          <button onClick={() => setGrid((v) => !v)} className="chip" data-active={grid}>{t.caseStudy.grid}: {grid ? "On" : "Off"}</button>
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[4px] border border-[var(--border)]" style={{ backgroundColor: s.bg }}>
          {grid && <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: `linear-gradient(to right, ${s.fg}22 1px, transparent 1px), linear-gradient(to bottom, ${s.fg}22 1px, transparent 1px)`, backgroundSize: "24px 24px" }} />}
          {grid && <div className="absolute h-[180px] w-[180px] border border-dashed" style={{ borderColor: `${s.fg}55` }} />}
          {grid && <div className="absolute h-[220px] w-[220px] border border-dashed" style={{ borderColor: `${s.fg}28` }} />}
          <div className="relative flex h-[140px] w-[140px] items-center justify-center rounded-[28px]" style={{ backgroundColor: surface === "accent" ? "rgba(246,245,240,0.12)" : `${s.fg}0d`, border: `1px solid ${s.fg}22` }}>
            <ScanMark size={88} color={s.fg} />
          </div>
          <div className="absolute bottom-4 left-4 font-mono-label text-[10px] uppercase tracking-[0.12em]" style={{ color: `${s.fg}99` }}>{project.name} / mark</div>
        </div>
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-5">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{t.caseStudy.scale}</p>
          <div className="mt-5 flex items-end gap-6 flex-wrap">
            {[16, 32, 64, 128].map((sz) => (
              <div key={sz} className="flex flex-col items-center gap-3">
                <div className="flex items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--bg-soft)]" style={{ width: Math.max(sz + 24, 48), height: Math.max(sz + 24, 48) }}>
                  <ScanMark size={sz} color="var(--fg)" />
                </div>
                <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{sz}px</span>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-[var(--border)] pt-5">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{locale === "en" ? "Usage notes" : "Catatan penggunaan"}</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--muted)]">
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span>{locale === "en" ? "Use the solid mark on light, dark, or accent surfaces." : "Gunakan mark solid di permukaan terang, gelap, atau aksen."}</span></li>
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span>{locale === "en" ? "Keep clear space around the scan frame for legibility." : "Jaga clear space di sekitar bingkai scan agar tetap terbaca."}</span></li>
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span>{locale === "en" ? "The 16px version is suitable for favicon/app icon use." : "Versi 16px cocok untuk favicon/ikon aplikasi."}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArtboardPlate({
  project,
  current,
  aspectClass,
  locale,
  videoRef,
  muted,
  big = false,
}: {
  project: Project;
  current: { label: string; note: { en: string; id: string }; tone: string };
  aspectClass: string;
  locale: "en" | "id";
  videoRef: React.RefObject<HTMLVideoElement | null>;
  muted: boolean;
  big?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]",
        aspectClass
      )}
      style={{ background: `linear-gradient(180deg, ${current.tone}20 0%, var(--bg-soft) 100%)` }}
    >
      {project.video ? (
        <div className="absolute inset-0 bg-black">
          <video ref={videoRef} src={project.video} className="h-full w-full object-cover" loop muted={muted} playsInline autoPlay />
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4 p-5 sm:p-7">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{project.name}</span>
            <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{project.aspect}</span>
          </div>
          <div className="px-5 sm:px-7">
            <div className="h-px w-16" style={{ backgroundColor: project.accent }} />
            <p className={cn("mt-5 max-w-[340px] font-display font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--fg)]", big ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>{current.label}</p>
            <p className="mt-4 max-w-[320px] text-sm leading-7 text-[var(--muted)]">{current.note[locale]}</p>
          </div>
          <div className="flex items-end justify-between gap-4 p-5 sm:p-7">
            <div className="space-y-2"><div className="h-1.5 w-28 rounded-full bg-[var(--border-strong)]" /><div className="h-1.5 w-20 rounded-full bg-[var(--border)]" /></div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.12em]" style={{ color: project.accent }}>{project.category}</span>
          </div>
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full border border-[var(--border)]" style={{ backgroundColor: `${project.accent}10` }} />
        </>
      )}
    </div>
  );
}

function ArtboardViewer({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const slides = project.slides?.length ? project.slides : [{ label: project.name, note: { en: project.category, id: project.category }, tone: project.accent }];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const current = slides[index];
  const aspectClass = project.aspect === "1:1" ? "aspect-square" : project.aspect === "4:5" ? "aspect-[4/5]" : project.aspect === "16:9" ? "aspect-video" : "aspect-[16/10]";

  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, prev, next]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {}); else v.pause();
  }, [playing]);

  return (
    <div className="surface rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.artboard}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{locale === "en" ? "Natural-ratio preview. Use arrows to browse slides." : "Pratinjau rasio asli. Gunakan panah untuk melihat slide."}</p>
        </div>
        <div className="flex items-center gap-2">
          {project.video && (
            <>
              <button onClick={() => setPlaying((v) => !v)} className="icon-btn" aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
              <button onClick={() => setMuted((v) => !v)} className="icon-btn" aria-label={muted ? "Unmute" : "Mute"}>{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</button>
            </>
          )}
          {slides.length > 1 && (
            <>
              <button onClick={prev} className="icon-btn" aria-label="Previous slide"><ChevronLeft size={16} /></button>
              <span className="font-mono-label text-[10px] text-[var(--muted-2)] min-w-[40px] text-center">{index + 1} / {slides.length}</span>
              <button onClick={next} className="icon-btn" aria-label="Next slide"><ChevronRight size={16} /></button>
            </>
          )}
          <button onClick={() => setLightbox(true)} className="btn-secondary !py-2 !px-3 !text-xs">{locale === "en" ? "Open" : "Buka"}</button>
        </div>
      </div>

      <div className="mt-5 mx-auto max-w-[760px]">
        <button onClick={() => setLightbox(true)} className="block w-full text-left cursor-pointer" aria-label="Open lightbox">
          <ArtboardPlate project={project} current={current} aspectClass={aspectClass} locale={locale} videoRef={videoRef} muted={muted} />
        </button>
      </div>

      {slides.length > 1 && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {slides.map((sl, i) => (
            <button key={sl.label + i} onClick={() => setIndex(i)} className={cn("min-w-[120px] rounded-[4px] border p-3 text-left transition-colors", i === index ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]")}>
              <p className="font-mono-label text-[9px] uppercase tracking-[0.1em] text-[var(--muted-2)]">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-sm font-medium text-[var(--fg)]">{sl.label}</p>
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-4 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
        <div><p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">{t.caseStudy.problem}</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{project.brief?.[locale] || project.description[locale]}</p></div>
        <div><p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">{t.caseStudy.format}</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{project.format?.[locale] || project.aspect}</p></div>
        <div><p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">{t.caseStudy.toolsLabel}</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{project.tools.join(", ")}</p></div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Artboard lightbox">
          <button className="absolute inset-0" aria-label="Close lightbox" onClick={() => setLightbox(false)} />
          <div className="relative z-10 w-full max-w-5xl">
            <div className="mb-3 flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <span className="font-mono-label text-[11px] tracking-[0.08em]">{project.name}</span>
                {slides.length > 1 && <span className="font-mono-label text-[10px] text-white/60">{index + 1} / {slides.length}</span>}
              </div>
              <div className="flex items-center gap-2">
                {slides.length > 1 && <><button onClick={prev} className="icon-btn !border-white/20 !text-white hover:!bg-white/10" aria-label="Previous"><ChevronLeft size={16} /></button><button onClick={next} className="icon-btn !border-white/20 !text-white hover:!bg-white/10" aria-label="Next"><ChevronRight size={16} /></button></>}
                <button onClick={() => setLightbox(false)} className="icon-btn !border-white/20 !text-white hover:!bg-white/10" aria-label="Close"><X size={16} /></button>
              </div>
            </div>
            <div className="mx-auto max-w-[860px]">
              <ArtboardPlate project={project} current={current} aspectClass={aspectClass} locale={locale} videoRef={videoRef} muted={muted} big />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CaseStudyView({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const reduce = useReducedMotion();
  const reveal = (delay: number) => reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay } };

  return (
    <main className="min-h-screen pb-20 pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-6">
        <motion.div {...reveal(0)}>
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]">
            <ArrowLeft size={15} />
            {t.caseStudy.back}
          </Link>
        </motion.div>

        <div className="mt-8 grid gap-8 border-b border-[var(--border)] pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.div {...reveal(0.05)}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-[3px] border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
                {project.category}
              </span>
              <span className="font-mono-label text-[11px] text-[var(--muted-2)]">{project.year}</span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-[var(--fg)] sm:text-6xl">{project.name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">{project.tagline[locale]}</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">{project.description[locale]}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">{t.caseStudy.live} <ArrowUpRight size={15} /></a>}
              {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary"><GithubIcon width={15} height={15} />{t.caseStudy.source}</a>}
            </div>
          </motion.div>

          <motion.div {...reveal(0.12)} className="surface rounded-[6px] p-5 sm:p-6">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">{t.caseStudy.overview}</p>
            <dl className="mt-5 space-y-4">
              <div className="flex items-start justify-between gap-6 border-b border-[var(--border)] pb-4"><dt className="text-sm text-[var(--muted)]">{t.caseStudy.role}</dt><dd className="text-right text-sm font-medium text-[var(--fg)]">{project.role[locale]}</dd></div>
              <div className="flex items-start justify-between gap-6 border-b border-[var(--border)] pb-4"><dt className="text-sm text-[var(--muted)]">{t.caseStudy.year}</dt><dd className="text-right font-mono-label text-sm text-[var(--fg)]">{project.year}</dd></div>
              <div className="flex items-start justify-between gap-6 border-b border-[var(--border)] pb-4"><dt className="text-sm text-[var(--muted)]">{t.caseStudy.stack}</dt><dd className="flex max-w-[280px] flex-wrap justify-end gap-1.5">{project.stack.map((s) => (<span key={s} className="rounded-[3px] border border-[var(--border)] bg-[var(--bg-soft)] px-2 py-1 font-mono-label text-[10px] text-[var(--muted)]">{s}</span>))}</dd></div>
              <div className="flex items-start justify-between gap-6"><dt className="text-sm text-[var(--muted)]">Link</dt><dd className="text-right text-sm">{project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]">{project.liveUrl.replace(/^https?:\/\//, "")} <ExternalLink size={13} /></a> : project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]">GitHub <ExternalLink size={13} /></a> : <span className="text-[var(--muted)]">—</span>}</dd></div>
            </dl>
          </motion.div>
        </div>

        {project.discipline === "uiux" && (
          <>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <motion.div {...reveal(0.1)} className="surface rounded-[6px] p-5 sm:p-6">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.problem}</p>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{project.problem?.[locale]}</p>
              </motion.div>
              <motion.div {...reveal(0.14)} className="surface rounded-[6px] p-5 sm:p-6">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.decisions}</p>
                <ul className="mt-4 space-y-3">{project.decisions?.[locale].map((d, i) => (<li key={i} className="flex gap-3 text-sm leading-7 text-[var(--muted)]"><span className="mt-0.5 font-mono-label text-[10px] text-[var(--accent)]">0{i + 1}</span><span>{d}</span></li>))}</ul>
              </motion.div>
            </div>

            <motion.div {...reveal(0.16)} className="surface mt-5 rounded-[6px] p-5 sm:p-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.flow}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.flow?.[locale].map((step, i) => (
                  <div key={i} className="rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-4">
                    <span className="font-mono-label text-[10px] text-[var(--muted-2)]">STEP 0{i + 1}</span>
                    <p className="mt-3 text-sm font-medium leading-6 text-[var(--fg)]">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div {...reveal(0.18)} className="surface rounded-[6px] p-5 sm:p-6">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.outcomes}</p>
                <ul className="mt-4 space-y-3">{project.outcomes?.[locale].map((o, i) => (<li key={i} className="flex gap-3 text-sm leading-7 text-[var(--muted)]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} /><span>{o}</span></li>))}</ul>
                <div className="mt-6 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">Note</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{locale === "en" ? "Outcomes are described qualitatively to stay factual." : "Hasil dijelaskan secara kualitatif agar tetap faktual."}</p>
                </div>
              </motion.div>
              <motion.div {...reveal(0.2)}><TokenPanel project={project} /></motion.div>
            </div>

            <motion.div {...reveal(0.22)} className="mt-5"><BeforeAfter project={project} /></motion.div>
          </>
        )}

        {project.discipline === "logo" && (
          <div className="mt-10 space-y-5">
            <motion.div {...reveal(0.1)} className="surface rounded-[6px] p-5 sm:p-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{t.caseStudy.problem}</p>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">{project.brief?.[locale]}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono-label text-[11px] text-[var(--muted-2)]">
                <span><span className="text-[var(--muted)]">{t.caseStudy.format}:</span> {project.format?.[locale]}</span>
                <span><span className="text-[var(--muted)]">{t.caseStudy.toolsLabel}:</span> {project.tools.join(", ")}</span>
              </div>
            </motion.div>
            <motion.div {...reveal(0.14)}><MarkInspector project={project} /></motion.div>
          </div>
        )}

        {(project.discipline === "poster" || project.discipline === "motion") && (
          <div className="mt-10 space-y-5">
            <motion.div {...reveal(0.1)}><ArtboardViewer project={project} /></motion.div>
          </div>
        )}

        {/* Prev / Next Project navigation */}
        {(() => {
          const idx = projects.findIndex((p) => p.slug === project.slug);
          const prevProject = projects[(idx - 1 + projects.length) % projects.length];
          const nextProject = projects[(idx + 1) % projects.length];
          return (
            <div className="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
              <Link
                href={`/work/${prevProject.slug}`}
                className="group flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                  <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
                  {locale === "id" ? "Proyek sebelumnya" : "Previous project"}
                </span>
                <span className="mt-2 font-display text-xl font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                  {prevProject.name}
                </span>
                <span className="mt-1 text-xs text-[var(--muted)]">{prevProject.category}</span>
              </Link>
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col items-end rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 text-right transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                  {locale === "id" ? "Proyek berikutnya" : "Next project"}
                  <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 font-display text-xl font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                  {nextProject.name}
                </span>
                <span className="mt-1 text-xs text-[var(--muted)]">{nextProject.category}</span>
              </Link>
            </div>
          );
        })()}
      </div>
    </main>
  );
}
