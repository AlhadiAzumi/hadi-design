"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

const tools = [
  "Figma",
  "Canva",
  "Illustrator",
  "After Effects",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Supabase",
];

export function AboutSection() {
  const { t, locale } = useSite();

  return (
    <section
      id="about"
      className="section-pad scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-soft)]/35"
    >
      <div className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
            {t.about.title}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-[var(--muted)]">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>

          <p className="mt-8 text-sm leading-7 text-[var(--muted)]">
            <span className="font-medium text-[var(--fg)]">
              {locale === "id" ? "Tools: " : "Tools: "}
            </span>
            {tools.join(" · ")}
          </p>

          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-[var(--fg)]">
            <a
              href="https://github.com/AlhadiAzumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/alhadiazumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href="mailto:alhadiazumifw@gmail.com"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
            >
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]">
              <Image
                src="/images/profile-placeholder.svg"
                alt="Alhadi Azumi"
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-tight text-[var(--fg)]">
                Alhadi Azumi
              </p>
              <p className="text-sm text-[var(--muted-2)]">@alhdzm</p>
            </div>
          </div>

          <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {t.about.facts.map((fact) => (
              <div key={fact.k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="shrink-0 text-sm text-[var(--muted-2)]">{fact.k}</dt>
                <dd className="text-right text-sm font-medium text-[var(--fg)]">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
