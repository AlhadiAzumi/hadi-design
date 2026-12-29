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

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#0b2747] to-[#06182c] px-5 pb-10 pt-16 text-white sm:px-6 md:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[#1477e0]/22 blur-[90px]"
      />
      <div className="relative mx-auto w-full max-w-[1160px]">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#b8f24f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8f24f]" />
              Contact
            </p>
            <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.03em] text-balance sm:text-6xl">
              {t.footer.cta}
            </h2>
            <p className="mt-3 text-base leading-7 text-white/75">{t.footer.ctaSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openBrief()}
              className="hero-cta-pill bg-white text-[#0b2747] hover:shadow-lg cursor-pointer"
            >
              {locale === "id" ? "Kirim brief" : "Send a brief"}
              <ArrowUpRight size={15} />
            </button>
            <button
              onClick={copy}
              className="hero-cta-pill border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 cursor-pointer"
            >
              {copied ? <Check size={15} className="text-[#b8f24f]" /> : <Copy size={15} />}
              {copied ? t.footer.copied : "alhadiazumifw@gmail.com"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
            <a
              href="https://github.com/AlhadiAzumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b8f24f]"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.linkedin.com/in/alhadiazumi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b8f24f]"
            >
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a
              href="mailto:alhadiazumifw@gmail.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b8f24f]"
            >
              Email <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-0.5 text-sm text-white/60 md:items-end">
              <p className="font-mono-label text-[11px] tracking-wide">@alhdzm</p>
              <p>&copy; 2026 {t.footer.rights}</p>
            </div>
            <button
              onClick={scrollTop}
              aria-label={locale === "id" ? "Kembali ke atas" : "Back to top"}
              title={locale === "id" ? "Kembali ke atas" : "Back to top"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0b2747] cursor-pointer"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
