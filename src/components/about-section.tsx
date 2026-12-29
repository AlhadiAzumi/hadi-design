"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, GraduationCap, Focus, ArrowUpRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

const tools = [
  "Figma",
  "Canva",
  "After Effects",
  "Illustrator",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Supabase",
];

export function AboutSection() {
  const { t, locale } = useSite();
  const reduce = useReducedMotion();
  const icons = [MapPin, Focus, GraduationCap];

  return (
    <section
      id="about"
      className="section-pad scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-soft)]/45"
    >
      <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label">{t.about.label}</p>
          <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">
            {t.about.title}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-[var(--muted)]">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>

          <div className="mt-7">
            <p className="mb-3 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              {locale === "id" ? "Tools yang biasa kupakai" : "Tools I work with"}
            </p>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <a
              href="https://github.com/AlhadiAzumi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !py-2.5"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/alhadiazumi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !py-2.5"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <a href="mailto:alhadiazumifw@gmail.com" className="btn-secondary !py-2.5">
              Email <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <div className="surface relative overflow-hidden rounded-3xl p-6 sm:col-span-2">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]">
                <Image
                  src="/images/profile-placeholder.svg"
                  alt={locale === "id" ? "Foto profil Alhadi Azumi" : "Alhadi Azumi portrait"}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/12 px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[#059669] dark:text-[#34d399]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  {locale === "id" ? "Tersedia untuk proyek" : "Available for projects"}
                </div>
                <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  Alhadi Azumi
                </p>
                <p className="font-mono-label text-xs text-[var(--muted-2)]">@alhdzm</p>
              </div>
            </div>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)]">
              {locale === "id"
                ? "Membuat poster, identitas visual, dan materi publikasi yang rapi dan mudah dipahami. Foto profil di atas bisa langsung kamu ganti di public/images."
                : "Creating posters, visual identities, and publication materials that are clear and easy to understand."}
            </p>
          </div>

          {t.about.facts.map((fact, i) => {
            const Icon = icons[i] || MapPin;
            return (
              <div
                key={fact.k}
                className="surface rounded-3xl p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-2 text-[var(--muted-2)]">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={14} />
                  </span>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.12em]">
                    {fact.k}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-[var(--fg)]">{fact.v}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
