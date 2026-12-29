"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Layers, PenTool, Pencil, ChevronDown, MessageSquare, Sparkles, RefreshCw, CheckCircle2 } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "edit",
    icon: Pencil,
    name: { en: "Design edits & revisions", id: "Edit & revisi desain" },
    desc: {
      en: "Already have a design? I can refine its layout, colors, type, or details while keeping your original direction.",
      id: "Sudah punya desain? Aku bisa bantu rapikan layout, warna, tipografi, atau detailnya tanpa menghilangkan arah awal.",
    },
    examples: { en: "Polish · Resize · Update", id: "Poles · Resize · Update" },
    briefType: { en: "Design Edit / Revision", id: "Edit / Revisi Desain" },
  },
  {
    id: "social",
    icon: Layers,
    name: { en: "Posters & social media", id: "Poster & media sosial" },
    desc: {
      en: "Fresh visuals for announcements, campaigns, events, and everyday content.",
      id: "Visual baru untuk pengumuman, promosi, event, dan konten harian.",
    },
    examples: { en: "Poster · Feed · Carousel", id: "Poster · Feed · Carousel" },
    briefType: { en: "Poster / Social Media Design", id: "Desain Poster / Media Sosial" },
  },
  {
    id: "brand",
    icon: PenTool,
    name: { en: "Logo & visual identity", id: "Logo & identitas visual" },
    desc: {
      en: "A recognizable logo and a simple visual direction for your project or community.",
      id: "Logo yang mudah dikenali dan arah visual sederhana untuk proyek atau komunitasmu.",
    },
    examples: { en: "Logo · Color · Basic guide", id: "Logo · Warna · Panduan dasar" },
    briefType: { en: "Logo & Visual Identity", id: "Logo & Identitas Visual" },
  },
  {
    id: "digital",
    icon: Code2,
    name: { en: "UI/UX & web design", id: "Desain UI/UX & web" },
    desc: {
      en: "Clear, easy-to-use interfaces for websites, landing pages, and digital products.",
      id: "Tampilan yang jelas dan mudah digunakan untuk website, landing page, dan produk digital.",
    },
    examples: { en: "Website · Landing page · App", id: "Website · Landing page · Aplikasi" },
    briefType: { en: "UI/UX & Web Design", id: "Desain UI/UX & Web" },
  },
];

const steps = [
  {
    icon: MessageSquare,
    num: "01",
    title: { id: "Cerita singkat", en: "Quick brief" },
    desc: { id: "Kirim ide, referensi, atau file lama.", en: "Share your idea, refs, or draft." },
  },
  {
    icon: Sparkles,
    num: "02",
    title: { id: "Konsep & draft", en: "Draft & direction" },
    desc: { id: "Aku susun arah visual pertama.", en: "I craft the first visual concept." },
  },
  {
    icon: RefreshCw,
    num: "03",
    title: { id: "Revisi bareng", en: "Friendly edits" },
    desc: { id: "Sesuaikan detail sampai pas.", en: "Refine details until it clicks." },
  },
  {
    icon: CheckCircle2,
    num: "04",
    title: { id: "Siap pakai", en: "Ready to ship" },
    desc: { id: "File rapi untuk layar atau cetak.", en: "Clean exports for web or print." },
  },
];

const faqs = [
  {
    q: {
      id: "Kalau belum punya konsep atau referensi yang jelas, boleh tanya dulu?",
      en: "Can I reach out even if I don't have a clear concept yet?",
    },
    a: {
      id: "Boleh banget! Ceritakan saja tujuan desainnya, untuk siapa, dan kira-kira kapan dibutuhkan. Nanti kita susun arah visualnya bareng.",
      en: "Of course! Just share the goal, audience, and rough timeline. We can shape the visual direction together.",
    },
  },
  {
    q: {
      id: "Berapa lama pengerjaan desain biasanya?",
      en: "How long does a typical design take?",
    },
    a: {
      id: "Tergantung jenis dan kerumitannya. Poster atau revisi ringan biasanya jauh lebih cepat dibanding paket identitas visual atau UI website.",
      en: "It depends on scope. A poster or quick edit takes much less time than a full visual identity or website UI.",
    },
  },
  {
    q: {
      id: "File akhir yang aku dapat apa saja?",
      en: "What final file formats will I receive?",
    },
    a: {
      id: "Sesuai kebutuhan—mulai dari PNG/JPG resolusi tinggi, PDF siap cetak, sampai link Figma atau source file vektor bila disepakati di awal.",
      en: "Whatever you need—high-res PNG/JPG, print-ready PDF, or editable Figma / vector files when agreed upfront.",
    },
  },
];

export function ServicesSection() {
  const { t, locale, openBrief } = useSite();
  const reduce = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copy =
    locale === "id"
      ? {
          label: "Jasa desain",
          title: "Ada desain yang perlu dibuat atau dirapikan?",
          sub: "Bisa mulai dari ide kosong, atau kirim desain yang sudah ada untuk dipoles. Ceritakan kebutuhanmu, lalu kita bahas arah, waktu, dan detailnya bersama.",
          prompt: "Belum yakin masuk kategori yang mana? Ceritakan saja dulu.",
          workflowTitle: "Alur kerja sederhana",
          faqTitle: "Pertanyaan yang sering ditanyakan",
        }
      : {
          label: "Design services",
          title: "Need a design made or polished?",
          sub: "Start with a blank idea, or bring an existing design for a refresh. Share what you need and we can work out the direction, timing, and details together.",
          prompt: "Not sure which service fits? Just tell me what you have in mind.",
          workflowTitle: "How we work together",
          faqTitle: "Frequently asked questions",
        };

  return (
    <section id="services" className="section-pad scroll-mt-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{copy.label}</p>
            <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{copy.sub}</p>
          </div>
          <button onClick={() => openBrief()} className="btn-primary w-fit">
            {locale === "id" ? "Mulai tanya / order" : "Ask about a project"}
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => openBrief(service.briefType[locale])}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                className="group flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)] sm:p-7 cursor-pointer"
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={18} />
                  </span>
                  <span className="rounded-full bg-[var(--bg-soft)] px-2.5 py-0.5 font-mono-label text-[10px] text-[var(--muted-2)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {service.name[locale]}
                </h3>
                <p className="mt-2 max-w-lg flex-1 text-sm leading-6 text-[var(--muted)]">
                  {service.desc[locale]}
                </p>
                <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <span className="font-mono-label text-[10px] tracking-wide text-[var(--muted-2)]">
                    {service.examples[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {t.services.openBrief}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 4-step workflow strip */}
        <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] p-6 sm:p-7">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            {copy.workflowTitle}
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--accent)]">
                      <Icon size={16} />
                    </span>
                    <span className="font-mono-label text-[11px] font-medium text-[var(--muted-2)]">
                      {step.num}
                    </span>
                    {i < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 border-t border-dashed border-[var(--border-strong)] lg:block"
                      />
                    )}
                  </div>
                  <p className="mt-3 font-display text-base font-semibold text-[var(--fg)]">
                    {step.title[locale]}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{step.desc[locale]}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive FAQ accordion */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              FAQ
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">
              {copy.faqTitle}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy.prompt}</p>
          </div>
          <div className="space-y-2.5">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-[var(--bg-elev)] transition-colors",
                    isOpen ? "border-[var(--accent)]/45" : "border-[var(--border)]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[var(--fg)]">{item.q[locale]}</span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        "shrink-0 text-[var(--muted-2)] transition-transform duration-200",
                        isOpen && "rotate-180 text-[var(--accent)]"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-6 text-[var(--muted)]">
                          {item.a[locale]}
                        </p>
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
