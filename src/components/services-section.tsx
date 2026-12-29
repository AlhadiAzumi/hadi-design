"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Layers, PenTool, Pencil } from "lucide-react";
import { useSite } from "@/components/site-provider";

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

export function ServicesSection() {
  const { t, locale, openBrief } = useSite();
  const reduce = useReducedMotion();
  const copy = locale === "id"
    ? {
        label: "Jasa desain",
        title: "Ada desain yang perlu dibuat atau dirapikan?",
        sub: "Bisa mulai dari ide kosong, atau kirim desain yang sudah ada untuk dipoles. Ceritakan kebutuhanmu, lalu kita bahas arah, waktu, dan detailnya bersama.",
        prompt: "Belum yakin masuk kategori yang mana? Ceritakan saja dulu.",
      }
    : {
        label: "Design services",
        title: "Need a design made or polished?",
        sub: "Start with a blank idea, or bring an existing design for a refresh. Share what you need and we can work out the direction, timing, and details together.",
        prompt: "Not sure which service fits? Just tell me what you have in mind.",
      };

  return (
    <section id="services" className="section-pad scroll-mt-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-label">{copy.label}</p>
            <h2 className="mt-5 font-serif-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance text-[var(--fg)] sm:text-6xl">{copy.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">{copy.sub}</p>
          </div>
          <button onClick={() => openBrief()} className="btn-primary w-fit">
            {locale === "id" ? "Mulai tanya / order" : "Ask about a project"}
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent)]/5 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] text-[var(--accent)]">
                    <Icon size={17} />
                  </span>
                  <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[var(--fg)]">{service.name[locale]}</h3>
                <p className="mt-2 max-w-lg flex-1 text-sm leading-6 text-[var(--muted)]">{service.desc[locale]}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <span className="font-mono-label text-[10px] tracking-wide text-[var(--muted-2)]">{service.examples[locale]}</span>
                  <button onClick={() => openBrief(service.briefType[locale])} className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]">
                    {t.services.openBrief}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-[var(--muted)]">{copy.prompt}</p>
      </div>
    </section>
  );
}
