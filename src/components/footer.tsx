"use client";

import { ArrowUpRight, Copy, Check, ArrowUp } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/components/site-provider";

export function Footer() {
  const { t, locale, toast, openBrief } = useSite();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText("alhadiazumifw@gmail.com");
    setCopied(true);
    toast(t.footer.copied);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <footer className="bg-[#0e141c] px-5 pb-10 pt-16 text-white sm:px-6 md:pt-20">
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-12 md:flex-row md:items-end">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              {t.footer.cta}
            </h2>
            <p className="mt-3 text-base text-white/65">{t.footer.ctaSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openBrief()}
              className="hero-cta-pill bg-white text-[#0e141c] cursor-pointer"
            >
              {locale === "id" ? "Kirim brief" : "Send a brief"}
            </button>
            <button
              onClick={copy}
              className="hero-cta-pill border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? t.footer.copied : "alhadiazumifw@gmail.com"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="https://github.com/AlhadiAzumi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="https://www.linkedin.com/in/alhadiazumi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href="mailto:alhadiazumifw@gmail.com" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              Email <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span>&copy; 2026 {t.footer.rights}</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={locale === "id" ? "Kembali ke atas" : "Back to top"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0e141c] cursor-pointer"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
