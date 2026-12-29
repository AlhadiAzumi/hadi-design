"use client";

import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/components/site-provider";

export function Footer() {
  const { t, toast } = useSite();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText("alhadiazumifw@gmail.com");
    setCopied(true);
    toast(t.footer.copied);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <footer className="bg-[#182d40] px-5 pb-10 pt-16 text-[#fff7e7] sm:px-6 md:pt-20">
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/20 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#b8eb55]">Contact</p>
            <h2 className="mt-4 font-serif-display text-5xl leading-[0.98] tracking-[-0.03em] text-balance sm:text-6xl">
              {t.footer.cta}
            </h2>
            <p className="mt-3 text-base leading-7 text-white/75">{t.footer.ctaSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="mailto:alhadiazumifw@gmail.com" className="btn-primary !rounded-full !bg-[#fff7e7] !text-[#182432]">
              alhadiazumifw@gmail.com
              <ArrowUpRight size={15} />
            </a>
            <button onClick={copy} className="btn-secondary !rounded-full !border-white/30 !text-white hover:!bg-white/10">
              {copied ? <Check size={15} className="text-[var(--accent)]" /> : <Copy size={15} />}
              {copied ? t.footer.copied : t.footer.copy}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
            <a href="https://github.com/AlhadiAzumi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]">
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="https://www.linkedin.com/in/alhadiazumi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href="mailto:alhadiazumifw@gmail.com" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]">
              Email <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="flex flex-col gap-2 text-sm text-white/55 md:items-end">
            <p className="font-mono-label text-[11px] tracking-wide">@alhdzm</p>
            <p>&copy; 2026 {t.footer.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
