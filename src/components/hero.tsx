"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Sparkles,
  Palette,
  Layers,
  CheckCircle2,
  MousePointerClick,
  ChevronRight,
} from "lucide-react";
import { useSite } from "@/components/site-provider";
import { projects } from "@/data/projects";

const highlights = [
  {
    code: "ID-2026",
    tag: { id: "PORTOFOLIO", en: "PORTFOLIO" },
    value: "10+",
    label: { id: "Karya pilihan", en: "Selected works" },
    sub: { id: "Poster · Brand · UI/UX", en: "Poster · Brand · UI/UX" },
    badge: { id: "Terbuka order", en: "Open for work" },
  },
  {
    code: "UIUX-04",
    tag: { id: "PRODUK DIGITAL", en: "DIGITAL PRODUCT" },
    value: "4",
    label: { id: "Live web apps", en: "Live web apps" },
    sub: { id: "Sakunode · Pseudonym · PNL", en: "Sakunode · Pseudonym · PNL" },
    badge: { id: "Lihat karya", en: "Explore work" },
  },
  {
    code: "FAST-RESP",
    tag: { id: "KOLABORASI", en: "COLLABORATION" },
    value: "24h",
    label: { id: "Respon cepat", en: "Quick reply" },
    sub: { id: "Revisi santai & terarah", en: "Clear & friendly revisions" },
    badge: { id: "Kirim brief", en: "Send a brief" },
  },
];

export function Hero() {
  const { locale, openBrief } = useSite();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightIdx, setHighlightIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24 });

  const cloudX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const cloudY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const cardsX = useTransform(smoothX, [-1, 1], [10, -10]);
  const cardsY = useTransform(smoothY, [-1, 1], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copy =
    locale === "id"
      ? {
          eyebrow: "DESAIN GRAFIS · BRAND · UI/UX",
          line1: "Ruang untuk",
          line2: "poster, identitas",
          line3: "dan karya digital",
          sub: "Semua ide visual dirangkai jadi jelas, estetik, dan siap dipakai. Mulai dari nol atau poles desain yang sudah kamu punya.",
          ctaPrimary: "Jelajahi karya",
          ctaSecondary: "Pesan desain",
          card1Text: "Kelola poster, brand kit, dan UI web dalam satu gaya yang rapi",
          card1Btn: "Mulai brief",
          card2Tag: "ARSIP",
          card2Big: `${projects.length}`,
          card2Label: "Proyek",
          card2Sub: "Siap dicek",
          card4From: "Ide kamu",
          card4FromTime: "Brief",
          card4To: "Siap tayang",
          card4ToTime: "Final",
          card4Btn: "Lihat alur kerja",
          hint: "Klik kartu untuk berinteraksi",
        }
      : {
          eyebrow: "GRAPHIC DESIGN · BRAND · UI/UX",
          line1: "Space for your",
          line2: "posters, identity",
          line3: "and digital craft",
          sub: "Everything visual shaped into clear, memorable, ready-to-use design. Start from scratch or polish what you already have.",
          ctaPrimary: "Explore work",
          ctaSecondary: "Order a design",
          card1Text: "Posters, brand kits, and web UI crafted cleanly in one place",
          card1Btn: "Start a brief",
          card2Tag: "ARCHIVE",
          card2Big: `${projects.length}`,
          card2Label: "Projects",
          card2Sub: "Ready to view",
          card4From: "Your idea",
          card4FromTime: "Brief",
          card4To: "Ready to ship",
          card4ToTime: "Final",
          card4Btn: "See workflow",
          hint: "Tap any card to interact",
        };

  const current = highlights[highlightIdx];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-sky relative isolate flex min-h-[min(920px,100svh)] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 text-center text-white sm:px-6 sm:pt-32 lg:pb-20"
    >
      {/* Atmospheric fluffy clouds */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { x: cloudX, y: cloudY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Left cloud bank */}
        <div className="cloud-blob cloud-drift-left -left-24 top-[18%] h-[340px] w-[360px]" />
        <div className="cloud-blob cloud-drift-left -left-10 top-[36%] h-[320px] w-[420px]" />
        <div className="cloud-blob cloud-drift-left -left-20 bottom-[2%] h-[380px] w-[520px]" />
        <div className="cloud-blob left-[8%] bottom-[-8%] h-[320px] w-[440px]" />
        {/* Right cloud bank */}
        <div className="cloud-blob cloud-drift-right -right-24 top-[16%] h-[360px] w-[380px]" />
        <div className="cloud-blob cloud-drift-right -right-12 top-[38%] h-[340px] w-[440px]" />
        <div className="cloud-blob cloud-drift-right -right-16 bottom-[0%] h-[400px] w-[540px]" />
        <div className="cloud-blob right-[10%] bottom-[-10%] h-[320px] w-[460px]" />
        {/* Soft center bottom mist */}
        <div className="cloud-blob left-1/2 bottom-[-18%] h-[360px] w-[900px] -translate-x-1/2 opacity-80" />
      </motion.div>

      {/* Soft blend fade into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--bg)] opacity-90 sm:h-28"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-3.5 py-1.5 font-mono-label text-[10px] font-medium tracking-[0.14em] text-white/95 backdrop-blur-md sm:mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#b8f24f]" />
          {copy.eyebrow}
        </motion.div>

        {/* Big crisp display headline */}
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          className="hero-display relative z-10 mx-auto max-w-[920px] font-display font-medium tracking-[-0.045em] text-white drop-shadow-[0_6px_28px_rgba(6,53,115,0.22)]"
        >
          <span className="block">{copy.line1}</span>
          <span className="block">{copy.line2}</span>
          <span className="block text-white/95">{copy.line3}</span>
        </motion.h1>

        {/* Floating Interactive Card Cluster (overlaps headline bottom on desktop, clean grid on mobile) */}
        <motion.div
          style={reduce ? undefined : { x: cardsX, y: cardsY }}
          className="relative z-20 mt-6 w-full max-w-[820px] md:-mt-10 lg:-mt-14"
        >
          {/* Desktop fanned overlapping layout */}
          <div className="hidden items-center justify-center md:flex md:h-[250px] lg:h-[268px]">
            {/* Card 1: Left white brief card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 36, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              whileHover={reduce ? undefined : { y: -12, rotate: -1, scale: 1.04, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.14 }}
              className="hero-float-a hero-card-surface relative z-20 -mr-4 w-[240px] shrink-0 bg-white p-4 text-left text-[#0f172a] lg:w-[258px]"
            >
              <div className="flex items-start gap-2">
                <p className="text-[13px] font-medium leading-[1.45] text-[#0f172a]">
                  {copy.card1Text}
                </p>
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#1477e0]">
                  <Sparkles size={13} />
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#f1f5f9] px-2 text-[10px] font-medium text-[#475569]">
                  <Palette size={10} /> Brand
                </span>
                <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#f1f5f9] px-2 text-[10px] font-medium text-[#475569]">
                  <Layers size={10} /> UI/UX
                </span>
              </div>
              <button
                onClick={() => openBrief()}
                className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0f172a] px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Plus size={13} />
                {copy.card1Btn}
              </button>
            </motion.div>

            {/* Card 2: Back-center white archive card */}
            <motion.button
              type="button"
              onClick={() => scrollTo("work")}
              initial={reduce ? false : { opacity: 0, y: 38, rotate: -14 }}
              animate={{ opacity: 1, y: -12, rotate: -9 }}
              whileHover={reduce ? undefined : { y: -26, rotate: -3, scale: 1.05, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.2 }}
              className="hero-card-surface relative z-10 -mr-14 w-[148px] shrink-0 bg-white/96 p-4 text-left text-[#0f172a] cursor-pointer lg:w-[158px]"
            >
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-6 rounded-sm bg-[#ef4444]" />
                <ArrowUpRight size={13} className="text-[#64748b]" />
              </div>
              <p className="mt-3 font-mono-label text-[9px] font-semibold tracking-[0.12em] text-[#1477e0]">
                {copy.card2Tag}
              </p>
              <p className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-[#0f172a]">
                {copy.card2Big}
              </p>
              <p className="text-xs font-medium text-[#334155]">{copy.card2Label}</p>
              <p className="mt-2 font-mono-label text-[9px] text-[#94a3b8]">{copy.card2Sub}</p>
            </motion.button>

            {/* Card 3: Front-center dark obsidian highlight card (interactive cycler!) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 42, rotate: 2 }}
              animate={{ opacity: 1, y: 6, rotate: 4 }}
              whileHover={reduce ? undefined : { y: -12, rotate: 0, scale: 1.05, zIndex: 45 }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.24 }}
              onClick={() => setHighlightIdx((prev) => (prev + 1) % highlights.length)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHighlightIdx((prev) => (prev + 1) % highlights.length);
                }
              }}
              aria-label={locale === "id" ? "Ganti sorotan portofolio" : "Cycle portfolio highlight"}
              className="hero-float-b hero-card-surface relative z-30 w-[186px] shrink-0 overflow-hidden border border-white/15 bg-gradient-to-b from-[#171e29] to-[#070a0f] p-4 text-left text-white cursor-pointer select-none lg:w-[198px]"
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex h-6 items-center gap-1 rounded-md bg-white/10 px-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f24f]" />
                  <span className="font-mono-label text-[9px] font-medium tracking-wider text-white/90">
                    @alhdzm
                  </span>
                </div>
                <span className="font-mono-label text-[9px] text-white/45">{current.code}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.code}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5"
                >
                  <p className="font-mono-label text-[9px] font-semibold tracking-[0.14em] text-[#60a5fa]">
                    {current.tag[locale]}
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-white">
                    {current.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/90">
                    {current.label[locale]}
                  </p>
                  <p className="mt-2.5 truncate text-[10px] text-white/50">
                    {current.sub[locale]}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5">
                <div className="flex gap-1">
                  {highlights.map((h, i) => (
                    <span
                      key={h.code}
                      className={`h-1 rounded-full transition-all ${
                        i === highlightIdx ? "w-4 bg-[#b8f24f]" : "w-1.5 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
                <ChevronRight size={13} className="text-white/50" />
              </div>
            </motion.div>

            {/* Card 4: Right white workflow route card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 38, rotate: 11 }}
              animate={{ opacity: 1, y: -6, rotate: 7 }}
              whileHover={reduce ? undefined : { y: -16, rotate: 1, scale: 1.04, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.3 }}
              className="hero-float-a hero-card-surface relative z-20 -ml-2 w-[178px] shrink-0 bg-white p-4 text-left text-[#0f172a] lg:w-[192px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold tracking-[-0.02em]">
                  {copy.card4From}
                </span>
                <ArrowUpRight size={14} className="text-[#1477e0]" />
              </div>

              <div className="my-2.5 flex items-center gap-2.5 pl-1">
                <div className="flex flex-col items-center">
                  <Sparkles size={12} className="text-[#1477e0]" />
                  <span className="my-1 h-7 w-px border-l border-dashed border-[#93c5fd]" />
                  <CheckCircle2 size={12} className="text-[#10b981]" />
                </div>
                <div className="flex flex-col justify-between gap-4 font-mono-label text-[10px] text-[#64748b]">
                  <span>{copy.card4FromTime}</span>
                  <span>{copy.card4ToTime}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold tracking-[-0.02em]">
                  {copy.card4To}
                </span>
                <ArrowRight size={13} className="text-[#10b981]" />
              </div>

              <button
                onClick={() => scrollTo("services")}
                className="mt-3.5 flex w-full items-center justify-center rounded-full bg-[#0f172a] px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {copy.card4Btn}
              </button>
            </motion.div>
          </div>

          {/* Mobile & Tablet clean 2x2 interactive card grid */}
          <div className="grid grid-cols-2 gap-3 text-left md:hidden">
            <button
              onClick={() => openBrief()}
              className="hero-card-surface flex flex-col justify-between bg-white p-3.5 text-[#0f172a] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#e8f2ff] text-[#1477e0]">
                  <Sparkles size={14} />
                </span>
                <Plus size={14} className="text-[#64748b]" />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold leading-snug">{copy.card1Btn}</p>
                <p className="mt-0.5 text-[10px] text-[#64748b]">Poster · Brand · UI</p>
              </div>
            </button>

            <button
              onClick={() => setHighlightIdx((prev) => (prev + 1) % highlights.length)}
              className="hero-card-surface flex flex-col justify-between border border-white/15 bg-gradient-to-b from-[#171e29] to-[#070a0f] p-3.5 text-white cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[9px] font-semibold tracking-wider text-[#60a5fa]">
                  {current.tag[locale]}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8f24f]" />
              </div>
              <div className="mt-3">
                <p className="text-2xl font-semibold tracking-tight">{current.value}</p>
                <p className="text-[11px] text-white/80">{current.label[locale]}</p>
              </div>
            </button>

            <Link
              href="/work/sakunode"
              className="hero-card-surface flex flex-col justify-between bg-white/95 p-3.5 text-[#0f172a]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[9px] font-semibold tracking-wider text-[#1477e0]">
                  FEATURED
                </span>
                <ArrowUpRight size={13} className="text-[#64748b]" />
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold">Sakunode</p>
                <p className="text-[10px] text-[#64748b]">SaaS / UI/UX</p>
              </div>
            </Link>

            <button
              onClick={() => scrollTo("services")}
              className="hero-card-surface flex flex-col justify-between bg-white/95 p-3.5 text-[#0f172a] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <CheckCircle2 size={15} className="text-[#10b981]" />
                <ArrowRight size={13} className="text-[#64748b]" />
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold">{copy.card4Btn}</p>
                <p className="text-[10px] text-[#64748b]">{copy.card4From} → {copy.card4To}</p>
              </div>
            </button>
          </div>

          <p className="mt-3 hidden items-center justify-center gap-1.5 text-[11px] font-medium text-white/75 md:inline-flex">
            <MousePointerClick size={12} />
            {copy.hint}
          </p>
        </motion.div>

        {/* Centered subtitle */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="mx-auto mt-6 max-w-[490px] text-balance text-sm leading-relaxed text-white/92 drop-shadow-[0_2px_12px_rgba(6,53,115,0.28)] sm:mt-7 sm:text-[15.5px]"
        >
          {copy.sub}
        </motion.p>

        {/* Clean crisp white pill CTA button + subtle secondary pill */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.34 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7"
        >
          <button
            onClick={() => scrollTo("work")}
            className="hero-cta-pill bg-white text-[#0b2747] shadow-[0_14px_30px_-10px_rgba(4,41,96,0.35)] hover:shadow-[0_18px_36px_-10px_rgba(4,41,96,0.45)] cursor-pointer"
          >
            {copy.ctaPrimary}
            <ArrowDown size={16} />
          </button>
          <button
            onClick={() => openBrief()}
            className="hero-cta-pill border border-white/40 bg-white/14 text-white backdrop-blur-md hover:bg-white/24 cursor-pointer"
          >
            {copy.ctaSecondary}
            <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
