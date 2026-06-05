"use client";

import { ReactNode, useEffect, useState } from "react";
import type { Locale } from "@/lib/translations";

type HomeHeroCarouselProps = {
  children: ReactNode;
  locale: Locale;
  intervalMs?: number;
};

const HERO_IMAGES = [
  "/mercatrip/hero-transfer.webp",
  "/mercatrip/hero-catamaran.webp",
  "/mercatrip/hero-cenote.webp"
];
const HERO_POSITIONS = ["center", "center", "center 45%"];
const HERO_PANEL_COPY = {
  es: {
    stops: ["Punta Cana", "Saona", "Cenotes"],
    note: "Rutas, playas y traslados con una identidad mas limpia para la nueva marca."
  },
  en: {
    stops: ["Punta Cana", "Saona", "Cenotes"],
    note: "Routes, beaches, and transfers with a cleaner identity for the new brand."
  },
  fr: {
    stops: ["Punta Cana", "Saona", "Cenotes"],
    note: "Routes, plages et transferts avec une identite plus claire pour la nouvelle marque."
  }
} as const;

export function HomeHeroCarousel({ children, locale, intervalMs = 4500 }: HomeHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = HERO_IMAGES.length;
  const panelCopy = HERO_PANEL_COPY[locale];

  useEffect(() => {
    if (maxIndex <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % maxIndex);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, maxIndex]);

  return (
    <section
      className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-center bg-cover"
      style={{
        backgroundImage: `url('${HERO_IMAGES[activeIndex]}')`,
        backgroundPosition: HERO_POSITIONS[activeIndex] ?? "center"
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,43,58,0.88)_0%,rgba(0,61,82,0.62)_48%,rgba(0,61,82,0.2)_100%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 via-slate-50/70 to-transparent" aria-hidden />
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[linear-gradient(180deg,rgba(67,205,210,0.28),rgba(244,165,28,0.18))] lg:block" aria-hidden />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 py-24 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
        <div className="min-w-0">{children}</div>
        <aside
          className="hidden rounded-[28px] border border-white/25 bg-white/10 p-5 text-white shadow-2xl shadow-black/20 backdrop-blur-md lg:block"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.28em] text-white/70">
            <span>Mercatrip</span>
            <span>DO</span>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <span className="text-6xl font-black leading-none text-white">0{activeIndex + 1}</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-brand">
              {panelCopy.stops[activeIndex]}
            </span>
          </div>
          <div className="mt-8 space-y-3">
            {HERO_IMAGES.map((image, index) => (
              <div key={image} className="h-2 overflow-hidden rounded-full bg-white/25">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    index === activeIndex ? "w-full bg-[#f4a51c]" : "w-1/4 bg-white/45"
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-white/15 bg-[#003d52]/60 p-4">
            <p className="text-sm font-semibold leading-6 text-white/80">
              {panelCopy.note}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
