"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "edit",
    name: { en: "Design edits & revisions", id: "Edit & revisi desain" },
    desc: {
      en: "Refine layout, colors, type, or details on a design you already have.",
      id: "Rapikan layout, warna, tipografi, atau detail dari desain yang sudah ada.",
    },
    meta: { en: "Polish · Resize", id: "Poles · Resize" },
    briefType: { en: "Design Edit / Revision", id: "Edit / Revisi Desain" },
  },
  {
    id: "social",
    name: { en: "Posters & social media", id: "Poster & media sosial" },
    desc: {
      en: "Posters, feeds, and carousels for events, announcements, and campaigns.",
      id: "Poster, feed, dan carousel untuk event, pengumuman, dan konten promosi.",
    },
    meta: { en: "Poster · Carousel", id: "Poster · Carousel" },
    briefType: { en: "Poster / Social Media Design", id: "Desain Poster / Media Sosial" },
  },
  {
    id: "brand",
    name: { en: "Logo & visual identity", id: "Logo & identitas visual" },
    desc: {
      en: "Simple, recognizable marks and color/type direction for projects or communities.",
      id: "Logo yang mudah dikenali beserta arah warna dan tipografi dasar.",
    },
    meta: { en: "Logo · Guide", id: "Logo · Panduan" },
    briefType: { en: "Logo & Visual Identity", id: "Logo & Identitas Visual" },
  },
  {
    id: "digital",
    name: { en: "UI/UX & web design", id: "Desain UI/UX & web" },
    desc: {
      en: "Clear, practical interfaces for landing pages, web apps, and student products.",
      id: "Antarmuka yang jelas dan enak dipakai untuk landing page atau web app.",
    },
    meta: { en: "Web · App UI", id: "Web · App UI" },
    briefType: { en: "UI/UX & Web Design", id: "Desain UI/UX & Web" },
  },
];

const steps = [
  { num: "01", title: { id: "Cerita", en: "Brief" }, desc: { id: "Kirim ide atau file lama.", en: "Share your idea or draft." } },
  { num: "02", title: { id: "Draft", en: "Draft" }, desc: { id: "Aku buat arah visual awal.", en: "First visual direction." } },
  { num: "03", title: { id: "Revisi", en: "Revise" }, desc: { id: "Sesuaikan sampai pas.", en: "Refine details together." } },
  { num: "04", title: { id: "Final", en: "Deliver" }, desc: { id: "File siap layar atau cetak.", en: "Clean final exports." } },
];

const faqs = [
  {
    q: {
      id: "Belum punya konsep jelas, boleh tanya dulu?",
      en: "Can I reach out without a clear concept yet?",
    },
    a: {
      id: "Boleh banget. Cukup ceritakan tujuannya untuk apa dan kapan dibutuhkan, nanti kita bahas arahnya bareng.",
      en: "Yes. Share what it's for and your rough deadline, and we can shape the direction together.",
    },
  },
  {
    q: {
      id: "Berapa lama pengerjaannya?",
      en: "How long does it usually take?",
    },
    a: {
      id: "Tergantung jenis desain. Poster atau revisi ringan biasanya jauh lebih cepat dibanding logo lengkap atau UI website.",
      en: "Depends on scope. A poster or quick edit is much faster than a full identity or website UI.",
    },
  },
  {
    q: {
      id: "File apa saja yang didapat?",
      en: "What final files will I get?",
    },
    a: {
      id: "PNG/JPG resolusi tinggi, PDF siap cetak, atau link Figma dan file vektor kalau disepakati di awal.",
      en: "High-res PNG/JPG, print-ready PDF, or editable Figma and vector files when agreed upfront.",
    },
  },
];

export function ServicesSection() {
  const { locale, openBrief } = useSite();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="services" className="section-pad scroll-mt-20">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
              {locale === "id" ? "Jasa desain & revisi." : "Services & design edits."}
            </h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">
              {locale === "id"
                ? "Bisa mulai dari nol, atau kirim desain yang sudah ada untuk dirapikan."
                : "Start from scratch, or send an existing design for a clean refresh."}
            </p>
          </div>
          <button onClick={() => openBrief()} className="btn-primary w-fit">
            {locale === "id" ? "Kirim brief" : "Send a brief"}
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Clean editorial ruled rows */}
        <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              onClick={() => openBrief(service.briefType[locale])}
              className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 py-7 text-left transition-colors hover:bg-[var(--bg-soft)]/55 sm:items-center sm:gap-8 sm:px-3 cursor-pointer"
            >
              <span className="font-mono-label text-xs text-[var(--muted-2)]">
                0{index + 1}
              </span>
              <div className="grid gap-1.5 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:gap-8">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  {service.name[locale]}
                </h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{service.desc[locale]}</p>
              </div>
              <span className="mt-1 inline-flex items-center gap-3 text-xs text-[var(--muted-2)] sm:mt-0">
                <span className="hidden md:inline">{service.meta[locale]}</span>
                <ArrowRight size={16} className="text-[var(--fg)] transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>

        {/* Simple 4-step row */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.num} className="border-t border-[var(--border)] pt-4">
              <span className="font-mono-label text-[11px] text-[var(--muted-2)]">{step.num}</span>
              <p className="mt-2 font-display text-base font-semibold text-[var(--fg)]">{step.title[locale]}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{step.desc[locale]}</p>
            </div>
          ))}
        </div>

        {/* Minimal hairline FAQ */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--fg)]">
            {locale === "id" ? "Pertanyaan umum" : "Common questions"}
          </h3>
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[var(--fg)]">{item.q[locale]}</span>
                    <ChevronDown
                      size={15}
                      className={cn(
                        "shrink-0 text-[var(--muted-2)] transition-transform duration-200",
                        isOpen && "rotate-180 text-[var(--fg)]"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm leading-6 text-[var(--muted)]">{item.a[locale]}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
