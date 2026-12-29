"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus, ChevronRight, Check } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { projects } from "@/data/projects";

const highlights = [
  {
    code: "2026",
    place: { id: "Lhokseumawe", en: "Lhokseumawe" },
    value: { id: `${projects.length} karya`, en: `${projects.length} works` },
    sub: { id: "Poster · Brand · UI", en: "Poster · Brand · UI" },
  },
  {
    code: "UI/UX",
    place: { id: "Web app", en: "Web apps" },
    value: { id: "4 live", en: "4 live" },
    sub: { id: "Sakunode · Pseudonym", en: "Sakunode · Pseudonym" },
  },
  {
    code: "ORDER",
    place: { id: "Freelance", en: "Freelance" },
    value: { id: "Buka", en: "Open" },
    sub: { id: "Revisi & desain baru", en: "Edits & new work" },
  },
];

export function Hero() {
  const { locale, openBrief } = useSite();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightIdx, setHighlightIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 26 });

  const cloudX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const cloudY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const cardsX = useTransform(smoothX, [-1, 1], [8, -8]);
  const cardsY = useTransform(smoothY, [-1, 1], [5, -5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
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
          line1: "Tempat buat",
          line2: "poster, logo,",
          line3: "dan antarmuka",
          sub: "Portofolio Alhadi Azumi. Bikin visual baru dari nol, atau rapikan desain yang sudah kamu punya.",
          ctaPrimary: "Lihat karya",
          card1Text: "Poster event, identitas visual, dan tampilan web yang siap dipakai.",
          card1Btn: "Kirim brief",
          card2Small: "Arsip",
          card2Big: `${projects.length}`,
          card2Sub: "Proyek",
          card4From: "Brief",
          card4To: "Final",
          card4Btn: "Lihat layanan",
        }
      : {
          line1: "Space for",
          line2: "posters, logos,",
          line3: "and interfaces",
          sub: "Portfolio of Alhadi Azumi. New visuals from scratch, or thoughtful edits to existing designs.",
          ctaPrimary: "View work",
          card1Text: "Event posters, visual identity, and web interfaces ready to use.",
          card1Btn: "Send brief",
          card2Small: "Archive",
          card2Big: `${projects.length}`,
          card2Sub: "Projects",
          card4From: "Brief",
          card4To: "Final",
          card4Btn: "See services",
        };

  const current = highlights[highlightIdx];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-sky relative isolate flex min-h-[min(880px,100svh)] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 text-center text-white sm:px-6 sm:pt-32 lg:pb-20"
    >
      {/* Clouds */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { x: cloudX, y: cloudY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="cloud-blob cloud-drift-left -left-24 top-[18%] h-[340px] w-[360px]" />
        <div className="cloud-blob cloud-drift-left -left-10 top-[36%] h-[320px] w-[420px]" />
        <div className="cloud-blob cloud-drift-left -left-20 bottom-[2%] h-[380px] w-[520px]" />
        <div className="cloud-blob left-[8%] bottom-[-8%] h-[320px] w-[440px]" />
        <div className="cloud-blob cloud-drift-right -right-24 top-[16%] h-[360px] w-[380px]" />
        <div className="cloud-blob cloud-drift-right -right-12 top-[38%] h-[340px] w-[440px]" />
        <div className="cloud-blob cloud-drift-right -right-16 bottom-[0%] h-[400px] w-[540px]" />
        <div className="cloud-blob right-[10%] bottom-[-10%] h-[320px] w-[460px]" />
        <div className="cloud-blob left-1/2 bottom-[-18%] h-[360px] w-[900px] -translate-x-1/2 opacity-80" />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--bg)] opacity-90 sm:h-28"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hero-display relative z-10 mx-auto max-w-[840px] font-display font-medium tracking-[-0.045em] text-white"
        >
          <span className="block">{copy.line1}</span>
          <span className="block">{copy.line2}</span>
          <span className="block text-white/94">{copy.line3}</span>
        </motion.h1>

        {/* Floating cards */}
        <motion.div
          style={reduce ? undefined : { x: cardsX, y: cardsY }}
          className="relative z-20 mt-7 w-full max-w-[780px] md:-mt-9 lg:-mt-12"
        >
          <div className="hidden items-center justify-center md:flex md:h-[240px] lg:h-[256px]">
            {/* Left white card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28, rotate: -9 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              whileHover={reduce ? undefined : { y: -10, rotate: -1, scale: 1.03, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.1 }}
              className="hero-card-surface relative z-20 -mr-4 w-[230px] shrink-0 bg-white p-4 text-left text-[#111318] lg:w-[244px]"
            >
              <p className="text-[13px] font-medium leading-[1.45] text-[#111318]">
                {copy.card1Text}
              </p>
              <button
                onClick={() => openBrief()}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#111318] px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
              >
                <Plus size={13} />
                {copy.card1Btn}
              </button>
            </motion.div>

            {/* Back white archive card */}
            <motion.button
              type="button"
              onClick={() => scrollTo("work")}
              initial={reduce ? false : { opacity: 0, y: 30, rotate: -12 }}
              animate={{ opacity: 1, y: -10, rotate: -8 }}
              whileHover={reduce ? undefined : { y: -22, rotate: -2, scale: 1.04, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.16 }}
              className="hero-card-surface relative z-10 -mr-12 w-[142px] shrink-0 bg-white/95 p-4 text-left text-[#111318] cursor-pointer lg:w-[152px]"
            >
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-5 rounded-[3px] bg-[#0f6fe6]" />
                <ArrowUpRight size={13} className="text-[#767e8e]" />
              </div>
              <p className="mt-4 text-[11px] font-medium text-[#767e8e]">{copy.card2Small}</p>
              <p className="mt-0.5 text-3xl font-semibold tracking-[-0.04em] text-[#111318]">
                {copy.card2Big}
              </p>
              <p className="text-xs text-[#525866]">{copy.card2Sub}</p>
            </motion.button>

            {/* Center dark card (click to cycle) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 34, rotate: 2 }}
              animate={{ opacity: 1, y: 4, rotate: 4 }}
              whileHover={reduce ? undefined : { y: -10, rotate: 0, scale: 1.04, zIndex: 45 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.2 }}
              onClick={() => setHighlightIdx((prev) => (prev + 1) % highlights.length)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHighlightIdx((prev) => (prev + 1) % highlights.length);
                }
              }}
              aria-label={locale === "id" ? "Lihat ringkasan lain" : "Next summary"}
              className="hero-card-surface relative z-30 w-[184px] shrink-0 overflow-hidden bg-[#0e1116] p-4 text-left text-white cursor-pointer select-none lg:w-[196px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-white/75">@alhdzm</span>
                <span className="font-mono-label text-[10px] text-white/45">{current.code}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.code}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-6"
                >
                  <p className="text-[11px] text-white/55">{current.place[locale]}</p>
                  <p className="mt-1 text-[28px] font-semibold leading-none tracking-[-0.04em] text-white">
                    {current.value[locale]}
                  </p>
                  <p className="mt-2 text-[11px] text-white/60">{current.sub[locale]}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1">
                  {highlights.map((h, i) => (
                    <span
                      key={h.code}
                      className={`h-1 rounded-full transition-all ${
                        i === highlightIdx ? "w-3.5 bg-white" : "w-1.5 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
                <ChevronRight size={13} className="text-white/45" />
              </div>
            </motion.div>

            {/* Right white flow card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, rotate: 10 }}
              animate={{ opacity: 1, y: -6, rotate: 7 }}
              whileHover={reduce ? undefined : { y: -14, rotate: 1, scale: 1.03, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.25 }}
              className="hero-card-surface relative z-20 -ml-2 w-[170px] shrink-0 bg-white p-4 text-left text-[#111318] lg:w-[182px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold tracking-[-0.02em]">{copy.card4From}</span>
                <ArrowUpRight size={14} className="text-[#0f6fe6]" />
              </div>
              <div className="my-2.5 flex items-center gap-2 pl-0.5">
                <div className="flex flex-col items-center">
                  <span className="h-2 w-2 rounded-full bg-[#0f6fe6]" />
                  <span className="my-1 h-7 w-px border-l border-dashed border-[#cbd2dc]" />
                  <Check size={11} className="text-[#111318]" />
                </div>
                <div className="flex flex-col justify-between gap-4 text-[10px] text-[#767e8e]">
                  <span>{locale === "id" ? "Diskusi" : "Talk"}</span>
                  <span>{locale === "id" ? "Siap pakai" : "Ready"}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold tracking-[-0.02em]">{copy.card4To}</span>
                <ArrowRight size={13} className="text-[#525866]" />
              </div>
              <button
                onClick={() => scrollTo("services")}
                className="mt-3.5 flex w-full items-center justify-center rounded-full bg-[#111318] px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
              >
                {copy.card4Btn}
              </button>
            </motion.div>
          </div>

          {/* Mobile 2x2 grid */}
          <div className="grid grid-cols-2 gap-3 text-left md:hidden">
            <button
              onClick={() => openBrief()}
              className="hero-card-surface flex flex-col justify-between bg-white p-4 text-[#111318] cursor-pointer"
            >
              <Plus size={16} className="text-[#111318]" />
              <div className="mt-4">
                <p className="text-xs font-semibold">{copy.card1Btn}</p>
                <p className="mt-0.5 text-[11px] text-[#767e8e]">Poster · Logo · UI</p>
              </div>
            </button>
            <button
              onClick={() => setHighlightIdx((prev) => (prev + 1) % highlights.length)}
              className="hero-card-surface flex flex-col justify-between bg-[#0e1116] p-4 text-white cursor-pointer"
            >
              <span className="font-mono-label text-[10px] text-white/50">{current.code}</span>
              <div className="mt-3">
                <p className="text-2xl font-semibold tracking-tight">{current.value[locale]}</p>
                <p className="text-[11px] text-white/60">{current.place[locale]}</p>
              </div>
            </button>
            <Link
              href="/work/sakunode"
              className="hero-card-surface flex flex-col justify-between bg-white/95 p-4 text-[#111318]"
            >
              <ArrowUpRight size={15} className="text-[#767e8e]" />
              <div className="mt-3">
                <p className="text-sm font-semibold">Sakunode</p>
                <p className="text-[11px] text-[#767e8e]">UI/UX & Web</p>
              </div>
            </Link>
            <button
              onClick={() => scrollTo("services")}
              className="hero-card-surface flex flex-col justify-between bg-white/95 p-4 text-[#111318] cursor-pointer"
            >
              <ArrowRight size={15} className="text-[#767e8e]" />
              <div className="mt-3">
                <p className="text-xs font-semibold">{copy.card4Btn}</p>
                <p className="text-[11px] text-[#767e8e]">{copy.card4From} → {copy.card4To}</p>
              </div>
            </button>
          </div>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mx-auto mt-7 max-w-[440px] text-balance text-sm leading-relaxed text-white/90 sm:text-[15.5px]"
        >
          {copy.sub}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
          className="mt-6 flex items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("work")}
            className="hero-cta-pill bg-white text-[#111318] shadow-[0_12px_28px_-10px_rgba(4,36,84,0.34)] cursor-pointer"
          >
            {copy.ctaPrimary}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
