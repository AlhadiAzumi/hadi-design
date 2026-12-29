"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  GripVertical,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useSite } from "@/components/site-provider";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/icons";
import { Footer } from "@/components/footer";

function TokenPanel({ project }: { project: Project }) {
  const { t, locale, toast } = useSite();
  const [copied, setCopied] = useState<string | null>(null);
  if (!project.tokens?.length) return null;

  const copy = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopied(hex);
    toast(`${hex} ${t.caseStudy.copied.toLowerCase()}`);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <div className="surface rounded-2xl p-5 sm:p-6">
      <div>
        <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.tokens}</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">{t.caseStudy.tokensSub}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.tokens.map((tok) => (
          <button
            key={tok.hex + tok.name}
            type="button"
            onClick={() => copy(tok.hex)}
            className="group rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2 text-left transition-colors hover:border-[var(--border-strong)] cursor-pointer"
          >
            <div
              className="relative h-20 w-full rounded-lg border border-[var(--border)]"
              style={{ backgroundColor: tok.hex }}
            >
              <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/25 text-white">
                {copied === tok.hex ? <Check size={12} /> : <Copy size={12} />}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[var(--fg)]">{tok.name}</p>
            <p className="mt-0.5 font-mono-label text-[10px] text-[var(--muted-2)]">{tok.hex}</p>
            <p className="mt-0.5 text-[11px] leading-5 text-[var(--muted)]">{tok.role[locale]}</p>
          </button>
        ))}
      </div>

      {project.typeScale?.length ? (
        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <p className="text-xs font-medium text-[var(--muted-2)]">{t.caseStudy.typeScale}</p>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {project.typeScale.map((type) => (
              <div
                key={type.label}
                className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-end sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--muted-2)]">{type.label}</p>
                  <p
                    className="mt-1 truncate text-[var(--fg)]"
                    style={{
                      fontSize: type.size,
                      fontWeight: type.weight,
                      lineHeight: 1.2,
                      fontFamily:
                        type.label === "Label" || type.label === "Badge"
                          ? "var(--font-mono), monospace"
                          : "var(--font-display), sans-serif",
                    }}
                  >
                    {type.sample}
                  </p>
                </div>
                <p className="shrink-0 font-mono-label text-[11px] text-[var(--muted-2)]">
                  {type.size} / {type.weight}
                </p>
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
    <div className="absolute inset-0 bg-[#f1f3f6] p-4 sm:p-6">
      <div className="flex h-full flex-col rounded-xl border border-dashed border-[#c9cfd8] bg-white p-4">
        <div className="flex items-center justify-between border-b border-dashed border-[#dde2e9] pb-3">
          <div className="h-3 w-20 rounded bg-[#d7dce4]" />
          <div className="flex gap-2">
            <div className="h-3 w-10 rounded bg-[#e5e9ef]" />
            <div className="h-3 w-10 rounded bg-[#e5e9ef]" />
            <div className="h-3 w-10 rounded bg-[#e5e9ef]" />
          </div>
        </div>
        <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <div className="h-3.5 w-24 rounded bg-[#d7dce4]" />
            <div className="h-7 w-3/4 rounded bg-[#d7dce4]" />
            <div className="h-7 w-2/3 rounded bg-[#e5e9ef]" />
            <div className="h-3 w-full rounded bg-[#e5e9ef]" />
            <div className="h-3 w-5/6 rounded bg-[#e5e9ef]" />
            <div className="mt-4 flex gap-2">
              <div className="h-8 w-24 rounded-full border border-[#c9cfd8] bg-[#f4f6f9]" />
              <div className="h-8 w-24 rounded-full border border-dashed border-[#c9cfd8]" />
            </div>
          </div>
          <div className="rounded-xl border border-dashed border-[#c9cfd8] bg-[#f6f8fa] p-3">
            <div className="mb-3 flex gap-2">
              <div className="h-5 w-16 rounded-full bg-[#e5e9ef]" />
              <div className="h-5 w-16 rounded-full bg-[#e5e9ef]" />
            </div>
            <div className="space-y-2">
              <div className="h-10 rounded-lg bg-[#eaeef3]" />
              <div className="h-10 rounded-lg bg-[#eaeef3]" />
              <div className="h-10 rounded-lg bg-[#eaeef3]" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="font-mono-label text-[10px] text-[#7c8492]">{project.name} · draft</p>
          <div className="h-3 w-16 rounded bg-[#e5e9ef]" />
        </div>
      </div>
    </div>
  );
}

function FinalMock({ project, locale }: { project: Project; locale: "en" | "id" }) {
  return (
    <div
      className="absolute inset-0 p-4 sm:p-6"
      style={{ background: `linear-gradient(155deg, ${project.accent}28 0%, #0e1116 58%, #151921 100%)` }}
    >
      <div className="flex h-full flex-col rounded-xl border border-white/10 bg-[#141821]/92 p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-md" style={{ backgroundColor: project.accent }} />
            <span className="font-display text-sm font-semibold text-white">{project.name}</span>
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 font-mono-label text-[9px] text-white"
            style={{ backgroundColor: `${project.accent}55` }}
          >
            Live
          </span>
        </div>
        <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <p className="text-[11px] font-medium" style={{ color: project.accent }}>
              {project.category}
            </p>
            <p className="font-display text-xl font-semibold leading-tight text-white sm:text-2xl">
              {project.tagline[locale]}
            </p>
            <p className="max-w-sm text-xs leading-5 text-white/60">
              {locale === "id"
                ? "Antarmuka tenang yang fokus pada alur jelas dan mudah dipindai."
                : "A calm interface focused on clear flow and quick scanning."}
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[10px] font-semibold text-[#0e1116]">
                {locale === "id" ? "Mulai" : "Explore"}
              </span>
              <span className="rounded-full border border-white/15 px-3.5 py-1.5 text-[10px] text-white/80">
                {locale === "id" ? "Detail" : "Details"}
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/25 p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] text-white/45">
                {locale === "id" ? "Aktivitas" : "Activity"}
              </span>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
            </div>
            <div className="flex h-24 items-end gap-1.5">
              {[35, 55, 42, 72, 58, 80, 64].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{ height: `${h}%`, background: project.accent, opacity: 0.78 }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="font-mono-label text-[10px] text-white/35">{project.name} · final</p>
          <div className="flex gap-1">
            {(project.tokens || []).slice(0, 4).map((tok) => (
              <span
                key={tok.hex}
                className="h-3 w-3 rounded-full border border-white/20"
                style={{ backgroundColor: tok.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BeforeAfter({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, next)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (dragging.current) update(e.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [update]);

  return (
    <div className="surface rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.compare}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t.caseStudy.compareSub}</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-[var(--muted-2)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#cbd2dc]" />
            {t.caseStudy.before}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.accent }} />
            {t.caseStudy.after}
          </span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative mt-5 aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-xl border border-[var(--border)] sm:aspect-[16/9]"
        onPointerDown={(e) => {
          dragging.current = true;
          update(e.clientX);
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
      >
        <FinalMock project={project} locale={locale} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <WireframeMock project={project} />
        </div>
        <div className="absolute top-0 bottom-0 z-10" style={{ left: `${pos}%` }}>
          <div className="absolute top-0 bottom-0 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.2)]" />
          <button
            type="button"
            aria-label="Drag to compare"
            className="absolute top-1/2 left-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/30 bg-[#0e1116] text-white shadow-lg"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(8, p - 4));
              if (e.key === "ArrowRight") setPos((p) => Math.min(92, p + 4));
            }}
          >
            <GripVertical size={15} />
          </button>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-white">
          {t.caseStudy.before}
        </span>
        <span
          className="pointer-events-none absolute right-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[10px] font-medium text-white"
          style={{ backgroundColor: project.accent }}
        >
          {t.caseStudy.after}
        </span>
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
      <path
        d="M5.5 8V6.5A1 1 0 0 1 6.5 5.5H8M16 5.5h1.5A1 1 0 0 1 18.5 6.5V8M18.5 16v1.5a1 1 0 0 1-1 1H16M8 18.5H6.5a1 1 0 0 1-1-1V16"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MarkInspector({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const [surface, setSurface] = useState<"paper" | "ink" | "accent">("paper");
  const [grid, setGrid] = useState(true);
  const surfaces = {
    paper: { bg: "#f4f6f9", fg: "#111318", label: "Light" },
    ink: { bg: "#0e1116", fg: "#f3f5f8", label: "Dark" },
    accent: { bg: project.accent, fg: "#ffffff", label: "Accent" },
  } as const;
  const s = surfaces[surface];

  return (
    <div className="surface rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.markInspector}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t.caseStudy.markInspectorSub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["paper", "ink", "accent"] as const).map((k) => (
            <button key={k} onClick={() => setSurface(k)} className="chip !px-3 !py-1 !text-xs" data-active={surface === k}>
              {surfaces[k].label}
            </button>
          ))}
          <button onClick={() => setGrid((v) => !v)} className="chip !px-3 !py-1 !text-xs" data-active={grid}>
            Grid: {grid ? "On" : "Off"}
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div
          className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] transition-colors"
          style={{ backgroundColor: s.bg }}
        >
          {grid && (
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage: `linear-gradient(to right, ${s.fg}20 1px, transparent 1px), linear-gradient(to bottom, ${s.fg}20 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            />
          )}
          {grid && <div className="absolute h-[176px] w-[176px] border border-dashed" style={{ borderColor: `${s.fg}50` }} />}
          {grid && <div className="absolute h-[216px] w-[216px] border border-dashed" style={{ borderColor: `${s.fg}26` }} />}
          <div
            className="relative flex h-[136px] w-[136px] items-center justify-center rounded-3xl"
            style={{ backgroundColor: `${s.fg}10`, border: `1px solid ${s.fg}22` }}
          >
            <ScanMark size={84} color={s.fg} />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
          <p className="text-xs font-medium text-[var(--muted-2)]">{t.caseStudy.scale}</p>
          <div className="mt-4 flex flex-wrap items-end gap-5">
            {[16, 32, 64, 128].map((sz) => (
              <div key={sz} className="flex flex-col items-center gap-2">
                <div
                  className="flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]"
                  style={{ width: Math.max(sz + 24, 46), height: Math.max(sz + 24, 46) }}
                >
                  <ScanMark size={sz} color="var(--fg)" />
                </div>
                <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{sz}px</span>
              </div>
            ))}
          </div>
          <div className="mt-7 border-t border-[var(--border)] pt-4">
            <p className="text-xs font-medium text-[var(--muted-2)]">
              {locale === "en" ? "Usage notes" : "Catatan penggunaan"}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-6 text-[var(--muted)]">
              <li>{locale === "en" ? "Use the solid mark on light, dark, or accent surfaces." : "Gunakan mark solid di latar terang, gelap, atau aksen."}</li>
              <li>{locale === "en" ? "Keep clear space around the scan frame." : "Sisakan ruang kosong di sekitar bingkai scan."}</li>
              <li>{locale === "en" ? "The 16px version works cleanly as a favicon." : "Ukuran 16px tetap jelas dipakai sebagai favicon."}</li>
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
        "relative flex w-full flex-col justify-between overflow-hidden rounded-2xl text-white",
        aspectClass
      )}
      style={{ backgroundColor: current.tone || project.accent }}
    >
      {project.video ? (
        <div className="absolute inset-0 bg-black">
          <video ref={videoRef} src={project.video} className="h-full w-full object-cover" loop muted={muted} playsInline autoPlay />
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4 p-5 text-xs text-white/75 sm:p-7">
            <span>{project.name}</span>
            <span className="font-mono-label text-[10px]">{project.aspect}</span>
          </div>
          <div className="px-5 sm:px-7">
            <p className={cn("max-w-[360px] font-display font-semibold leading-[1.05] tracking-[-0.03em]", big ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>
              {current.label}
            </p>
            <p className="mt-3 max-w-[320px] text-sm leading-6 text-white/80">{current.note[locale]}</p>
          </div>
          <div className="flex items-end justify-between gap-4 border-t border-white/20 p-5 text-xs text-white/75 sm:p-7">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
        </>
      )}
    </div>
  );
}

function ArtboardViewer({ project }: { project: Project }) {
  const { t, locale } = useSite();
  const slides = project.slides?.length
    ? project.slides
    : [{ label: project.name, note: { en: project.description.en, id: project.description.id }, tone: project.accent }];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const current = slides[index];
  const aspectClass =
    project.aspect === "1:1"
      ? "aspect-square"
      : project.aspect === "4:5"
      ? "aspect-[4/5]"
      : project.aspect === "16:9"
      ? "aspect-video"
      : "aspect-[16/10]";

  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, prev, next]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  return (
    <div className="surface rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.artboard}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {locale === "en" ? "Natural-ratio preview. Click to enlarge." : "Pratinjau rasio asli. Klik untuk memperbesar."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {project.video && (
            <>
              <button onClick={() => setPlaying((v) => !v)} className="icon-btn" aria-label={playing ? "Pause" : "Play"}>
                {playing ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button onClick={() => setMuted((v) => !v)} className="icon-btn" aria-label={muted ? "Unmute" : "Mute"}>
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            </>
          )}
          {slides.length > 1 && (
            <>
              <button onClick={prev} className="icon-btn" aria-label="Previous slide"><ChevronLeft size={15} /></button>
              <span className="min-w-[38px] text-center font-mono-label text-[11px] text-[var(--muted-2)]">
                {index + 1} / {slides.length}
              </span>
              <button onClick={next} className="icon-btn" aria-label="Next slide"><ChevronRight size={15} /></button>
            </>
          )}
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[720px]">
        <button onClick={() => setLightbox(true)} className="block w-full text-left cursor-zoom-in" aria-label="Open lightbox">
          <ArtboardPlate project={project} current={current} aspectClass={aspectClass} locale={locale} videoRef={videoRef} muted={muted} />
        </button>
      </div>

      {slides.length > 1 && (
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {slides.map((sl, i) => (
            <button
              key={sl.label + i}
              onClick={() => setIndex(i)}
              className={cn(
                "rounded-xl border p-2.5 text-left transition-colors cursor-pointer",
                i === index
                  ? "border-[var(--fg)] bg-[var(--bg-soft)]"
                  : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
              )}
            >
              <div className="h-2 w-8 rounded-full" style={{ backgroundColor: sl.tone }} />
              <p className="mt-2 text-xs font-medium text-[var(--fg)]">{sl.label}</p>
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-5 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium text-[var(--muted-2)]">{t.caseStudy.problem}</p>
          <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{project.brief?.[locale] || project.description[locale]}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-[var(--muted-2)]">{t.caseStudy.format}</p>
          <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{project.format?.[locale] || project.aspect}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-[var(--muted-2)]">{t.caseStudy.toolsLabel}</p>
          <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{project.tools.join(", ")}</p>
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-label="Artboard lightbox">
          <button className="absolute inset-0" aria-label="Close lightbox" onClick={() => setLightbox(false)} />
          <div className="relative z-10 w-full max-w-4xl">
            <div className="mb-3 flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3 text-sm">
                <span className="font-medium">{project.name}</span>
                {slides.length > 1 && <span className="font-mono-label text-xs text-white/60">{index + 1} / {slides.length}</span>}
              </div>
              <div className="flex items-center gap-2">
                {slides.length > 1 && (
                  <>
                    <button onClick={prev} className="icon-btn !border-white/25 !text-white hover:!bg-white/10" aria-label="Previous"><ChevronLeft size={15} /></button>
                    <button onClick={next} className="icon-btn !border-white/25 !text-white hover:!bg-white/10" aria-label="Next"><ChevronRight size={15} /></button>
                  </>
                )}
                <button onClick={() => setLightbox(false)} className="icon-btn !border-white/25 !text-white hover:!bg-white/10" aria-label="Close"><X size={15} /></button>
              </div>
            </div>
            <div className="mx-auto max-w-[780px]">
              <ArtboardPlate project={project} current={current} aspectClass={aspectClass} locale={locale} videoRef={videoRef} muted={muted} big />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const briefPresetByDiscipline: Record<Project["discipline"], { id: string; en: string }> = {
  poster: { id: "Desain Poster / Media Sosial", en: "Poster / Social Media Design" },
  logo: { id: "Logo & Identitas Visual", en: "Logo & Visual Identity" },
  uiux: { id: "Desain UI/UX & Web", en: "UI/UX & Web Design" },
  motion: { id: "Poster / Social Media Design", en: "Poster / Social Media Design" },
};

export function CaseStudyView({ project }: { project: Project }) {
  const { t, locale, openBrief } = useSite();
  const reduce = useReducedMotion();
  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
        };

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <>
      <main className="min-h-screen pb-20 pt-24 sm:pt-28">
        <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-6">
          <motion.div {...reveal(0)}>
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              <ArrowLeft size={14} />
              {t.caseStudy.back}
            </Link>
          </motion.div>

          <div className="mt-8 grid gap-10 border-b border-[var(--border)] pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <motion.div {...reveal(0.04)}>
              <p className="text-sm text-[var(--muted-2)]">
                {project.category} · {project.year}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[var(--fg)] sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-3 max-w-xl text-lg leading-7 text-[var(--fg)]/85">{project.tagline[locale]}</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">{project.description[locale]}</p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5">
                    {t.caseStudy.live} <ArrowUpRight size={14} />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5">
                    <GithubIcon width={14} height={14} />
                    {t.caseStudy.source}
                  </a>
                )}
                <button
                  onClick={() => openBrief(briefPresetByDiscipline[project.discipline][locale])}
                  className={cn(project.liveUrl || project.repoUrl ? "btn-secondary !py-2.5" : "btn-primary !py-2.5")}
                >
                  {locale === "id" ? "Tanya proyek serupa" : "Ask about similar work"}
                </button>
              </div>
            </motion.div>

            <motion.div {...reveal(0.08)}>
              <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                <div className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm text-[var(--muted-2)]">{t.caseStudy.role}</dt>
                  <dd className="text-right text-sm font-medium text-[var(--fg)]">{project.role[locale]}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm text-[var(--muted-2)]">{t.caseStudy.year}</dt>
                  <dd className="text-right font-mono-label text-sm text-[var(--fg)]">{project.year}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm text-[var(--muted-2)]">{t.caseStudy.stack}</dt>
                  <dd className="text-right text-sm text-[var(--fg)]">{project.stack.join(" · ")}</dd>
                </div>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-sm text-[var(--muted-2)]">Link</dt>
                    <dd className="text-right text-sm">
                      <a
                        href={project.liveUrl || project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
                      >
                        {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "") : "GitHub"}
                        <ExternalLink size={12} />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </motion.div>
          </div>

          {project.discipline === "uiux" && (
            <div className="mt-10 space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <motion.div {...reveal(0.08)} className="surface rounded-2xl p-5 sm:p-6">
                  <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.problem}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{project.problem?.[locale]}</p>
                </motion.div>
                <motion.div {...reveal(0.12)} className="surface rounded-2xl p-5 sm:p-6">
                  <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.decisions}</h2>
                  <ul className="mt-3 space-y-2.5">
                    {project.decisions?.[locale].map((d, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
                        <span className="mt-0.5 font-mono-label text-[11px] text-[var(--muted-2)]">0{i + 1}</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div {...reveal(0.14)} className="surface rounded-2xl p-5 sm:p-6">
                <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.flow}</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {project.flow?.[locale].map((step, i) => (
                    <div key={i} className="border-t border-[var(--border)] pt-3">
                      <span className="font-mono-label text-[11px] text-[var(--muted-2)]">0{i + 1}</span>
                      <p className="mt-1.5 text-sm font-medium text-[var(--fg)]">{step}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
                <motion.div {...reveal(0.16)} className="surface rounded-2xl p-5 sm:p-6">
                  <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.outcomes}</h2>
                  <ul className="mt-3 space-y-2.5">
                    {project.outcomes?.[locale].map((o, i) => (
                      <li key={i} className="text-sm leading-6 text-[var(--muted)]">{o}</li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div {...reveal(0.18)}>
                  <TokenPanel project={project} />
                </motion.div>
              </div>

              <motion.div {...reveal(0.2)}>
                <BeforeAfter project={project} />
              </motion.div>
            </div>
          )}

          {project.discipline === "logo" && (
            <div className="mt-10 space-y-5">
              <motion.div {...reveal(0.08)} className="surface rounded-2xl p-5 sm:p-6">
                <h2 className="font-display text-base font-semibold text-[var(--fg)]">{t.caseStudy.problem}</h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[var(--muted)]">{project.brief?.[locale]}</p>
                <p className="mt-4 text-xs text-[var(--muted-2)]">
                  {project.format?.[locale]} · {project.tools.join(", ")}
                </p>
              </motion.div>
              <motion.div {...reveal(0.12)}>
                <MarkInspector project={project} />
              </motion.div>
            </div>
          )}

          {(project.discipline === "poster" || project.discipline === "motion") && (
            <div className="mt-10">
              <motion.div {...reveal(0.08)}>
                <ArtboardViewer project={project} />
              </motion.div>
            </div>
          )}

          {/* Previous / Next */}
          <div className="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
            <Link
              href={`/work/${prevProject.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 transition-colors hover:border-[var(--fg)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-2)]">
                <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
                {locale === "id" ? "Sebelumnya" : "Previous"}
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-[var(--fg)]">{prevProject.name}</span>
              <span className="mt-0.5 text-xs text-[var(--muted)]">{prevProject.category}</span>
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-5 text-right transition-colors hover:border-[var(--fg)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-2)]">
                {locale === "id" ? "Berikutnya" : "Next"}
                <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-[var(--fg)]">{nextProject.name}</span>
              <span className="mt-0.5 text-xs text-[var(--muted)]">{nextProject.category}</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
