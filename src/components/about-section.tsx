"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, GraduationCap, Focus, ArrowUpRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

export function AboutSection() {
  const { t, locale } = useSite();
  const reduce = useReducedMotion();
  const icons = [MapPin, Focus, GraduationCap];

  return (
    <section id="about" className="section-pad scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/35">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <p className="section-label">{t.about.label}</p>
          <h2 className="mt-5 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">{t.about.title}</h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-[var(--muted)]">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://github.com/AlhadiAzumi" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5">GitHub <ArrowUpRight size={15} /></a>
            <a href="https://www.linkedin.com/in/alhadiazumi" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5">LinkedIn <ArrowUpRight size={15} /></a>
            <a href="mailto:alhadiazumifw@gmail.com" className="btn-secondary !py-2.5">Email <ArrowUpRight size={15} /></a>
          </div>
        </motion.div>

        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }} className="grid gap-4 sm:grid-cols-2">
          <div className="surface relative overflow-hidden rounded-2xl p-6 sm:col-span-2">
            <div className="flex items-start">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-soft)] font-display text-xl font-semibold text-[var(--accent)]">AA</div>
                <div>
                  <p className="font-display text-xl font-semibold tracking-tight text-[var(--fg)]">Alhadi Azumi</p>
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)]">
              {locale === "id" ? "Membuat poster, identitas visual, dan materi publikasi yang rapi dan mudah dipahami." : "Creating posters, visual identities, and publication materials that are clear and easy to understand."}
            </p>
          </div>

          {t.about.facts.map((fact, i) => {
            const Icon = icons[i] || MapPin;
            return (
              <div key={fact.k} className="surface rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[var(--muted-2)]">
                  <Icon size={14} className="text-[var(--accent)]" />
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.14em]">{fact.k}</span>
                </div>
                <p className="mt-3 text-sm font-medium leading-6 text-[var(--fg)]">{fact.v}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
