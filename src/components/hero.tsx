"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

export function Hero() {
  const { locale, openBrief } = useSite();
  const copy = locale === "id"
    ? {
        eyebrow: "DESAIN GRAFIS · LHOKSEUMAWE, INDONESIA",
        first: "Halo, aku",
        name: "Alhadi.",
        description: "Aku bikin visual yang menarik perhatian dan menyampaikan cerita—mulai dari poster, konten sosial, sampai identitas visual.",
        order: "Punya ide? Cerita yuk",
        work: "Lihat karya",
        photo: "FOTO PROFIL · GANTI NANTI",
      }
    : {
        eyebrow: "GRAPHIC DESIGN · LHOKSEUMAWE, INDONESIA",
        first: "Hello, I'm",
        name: "Alhadi.",
        description: "I create visuals that catch the eye and tell a story—from posters and social content to visual identities.",
        order: "Have an idea? Let's talk",
        work: "Explore my work",
        photo: "PROFILE PHOTO · REPLACE LATER",
      };

  const scrollToWork = () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className="hero-splash relative isolate flex min-h-[min(900px,100svh)] flex-col items-center overflow-hidden px-5 pb-8 pt-28 text-center text-[#fff7e7] sm:px-8 sm:pt-32">
      <div aria-hidden="true" className="hero-rings pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[min(94vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <p className="relative z-10 font-mono-label text-[10px] font-semibold tracking-[0.18em] sm:text-xs">{copy.eyebrow}</p>

      <h1 className="relative z-20 mt-5 flex w-full flex-col items-center font-serif-display leading-[0.76] tracking-[-0.045em]">
        <span className="hero-headline">{copy.first}</span>
        <span className="hero-name">{copy.name}</span>
      </h1>

      <div className="hero-portrait absolute left-1/2 top-[47%] z-10 aspect-[4/5] w-[min(42vw,280px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-t-[48%] border-[7px] border-[#9cdc35] bg-[#18202c] shadow-[0_20px_80px_rgba(4,23,54,.28)] sm:w-[min(32vw,340px)]">
        <Image
          src="/images/profile-placeholder.svg"
          alt={locale === "id" ? "Placeholder foto profil, ganti dengan foto kamu" : "Profile photo placeholder, replace with your portrait"}
          fill
          priority
          sizes="(max-width: 640px) 42vw, 340px"
          className="object-cover"
        />
        <span className="absolute inset-x-0 bottom-0 bg-[#10141b]/75 px-2 py-2 font-mono-label text-[8px] font-semibold tracking-[0.12em] text-white sm:text-[9px]">{copy.photo}</span>
      </div>

      <div className="relative z-20 mt-auto grid w-full max-w-[1160px] grid-cols-1 items-end gap-6 pt-10 text-left sm:grid-cols-[minmax(0,1fr)_auto]">
        <p className="min-w-0 max-w-[390px] text-sm leading-6 text-white/85 sm:text-base sm:leading-7">{copy.description}</p>
        <div className="flex flex-wrap gap-2 sm:justify-center">
          <button onClick={() => openBrief()} className="hero-cta hero-cta-light">
            {copy.order}<ArrowRight size={15} />
          </button>
          <button onClick={scrollToWork} className="hero-cta hero-cta-outline">
            {copy.work}<ArrowDown size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
