"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { LUXURY_EASE } from "./MotionPrimitives";

export interface SpotlightCardItem {
  image: string;
  alt: string;
  title: string;
  label: string;
}

export interface SpotlightCategory {
  id: string;
  label: string;
  items: SpotlightCardItem[];
}

interface SpotlightShowcaseCarouselProps {
  title: string;
  subtitle: string;
  categories: SpotlightCategory[];
}

export function SpotlightShowcaseCarousel({
  title,
  subtitle,
  categories,
}: SpotlightShowcaseCarouselProps) {
  const reducedMotion = useReducedMotion();
  const [activeCatIdx, setActiveCatIdx] = useState(0);
  const activeCategory = categories[activeCatIdx] ?? categories[0];

  return (
    <section
      id="explore"
      className="nav-scroll-target border-b border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-8 sm:space-y-9">
        <div className="mx-auto max-w-3xl space-y-2.5 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            AALAM &amp; Coco Bliss · Anaikatti
          </span>
          <h2 className="font-display text-[22px] font-semibold leading-tight text-[#141414]">
            {title}
          </h2>
          <p className="text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            {subtitle}
          </p>
        </div>

        {categories.length > 0 && (
          <div
            role="group"
            aria-label="Filter the Anaikatti showcase"
            className="flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible"
          >
            {categories.map((category, idx) => {
              const isActive = idx === activeCatIdx;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCatIdx(idx)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[10px] font-medium transition duration-300 sm:px-5 sm:text-xs ${
                    isActive
                      ? "border-[#141414] bg-[#141414] text-white shadow-sm"
                      : "border-[#D1D5DB] bg-white text-[#4B5563] hover:border-[#141414] hover:text-[#141414]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        )}

        {activeCategory && (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              {activeCategory.items.slice(0, 3).map((item, idx) => (
                <motion.article
                  key={`${activeCategory.id}-${item.title}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
                  className="group relative isolate h-[330px] overflow-hidden rounded-[1.35rem] bg-[#263126] shadow-[0_18px_46px_rgba(17,24,39,0.14)] sm:h-[360px] lg:h-[400px]"
                >
                  <motion.img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    initial={reducedMotion ? false : { scale: 1.045 }}
                    animate={{ scale: 1 }}
                    whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                    transition={{ duration: 0.85, ease: LUXURY_EASE }}
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/10 to-black/5 transition-colors duration-500 group-hover:from-black/90"
                  />

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-black/35 px-4 py-3.5 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:px-5 sm:py-4">
                    <h3 className="font-display text-[22px] font-semibold leading-tight">
                      {item.title}
                    </h3>
                    <div className="my-2.5 border-t border-white/30" />
                    <p className="flex items-start gap-2 text-[11px] font-medium leading-relaxed text-white/90 sm:text-xs">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
