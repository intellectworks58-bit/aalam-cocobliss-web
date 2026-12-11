"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LUXURY_EASE } from "./MotionPrimitives";

export interface SpotlightCardItem {
  image: string;
  alt: string;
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

const SLIDE_INTERVAL_MS = 5200;

export function SpotlightShowcaseCarousel({
  title,
  subtitle,
  categories,
}: SpotlightShowcaseCarouselProps) {
  const reducedMotion = useReducedMotion();
  const [activeCatIdx, setActiveCatIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeCategory = categories[activeCatIdx] ?? categories[0];
  const items = activeCategory?.items ?? [];
  const total = items.length;
  const safeIdx = activeIdx % Math.max(total, 1);
  const current = items[safeIdx] ?? items[0];

  useEffect(() => {
    if (paused || reducedMotion || total <= 1) return;
    const timer = setTimeout(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [safeIdx, activeCatIdx, paused, reducedMotion, total]);

  const handleCategoryChange = (idx: number) => {
    setActiveCatIdx(idx);
    setActiveIdx(0);
  };

  return (
    <section
      id="explore"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="nav-scroll-target bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E5E7EB]"
    >
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Centered Header + Animated Underline Tabs */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414] leading-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {categories.length > 0 && (
          <div className="flex items-center justify-center gap-5 sm:gap-8 max-w-3xl mx-auto border-b border-[#E5E7EB] pb-3.5">
            {categories.map((cat, idx) => {
              const isActive = idx === activeCatIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(idx)}
                  className={`relative pb-1 text-[11px] sm:text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    isActive
                      ? "font-semibold text-[#141414]"
                      : "font-medium text-[#9CA3AF] hover:text-[#4B5563]"
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.span
                      layoutId="showcase-tab-underline"
                      transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      className="absolute -bottom-[15px] left-0 right-0 h-[2px] bg-[#141414]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Balanced Editorial Gallery: Zero Empty Vertical Gaps */}
        {current && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F7F7F8] aspect-[16/10] sm:aspect-[16/9] shadow-[0_18px_48px_rgba(17,24,39,0.10)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  initial={reducedMotion ? false : { opacity: 0.35, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0.35 }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />

              <motion.div
                key={`cap-${current.image}`}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md rounded-xl bg-white/95 backdrop-blur-sm border border-[#E5E7EB] px-4 py-3 shadow-sm"
              >
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6B7280] font-semibold">
                  {activeCategory.label} · 0{safeIdx + 1} / 0{total}
                </span>
                <p className="text-xs sm:text-sm font-medium text-[#141414] mt-0.5">
                  {current.label}
                </p>
              </motion.div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-3 bg-[#F7F7F8] rounded-2xl border border-[#E5E7EB] p-3.5 sm:p-4">
              <div className="flex-1 grid grid-cols-1 gap-2.5">
                {items.map((item, idx) => {
                  const selected = idx === safeIdx;
                  return (
                    <motion.button
                      key={`${activeCategory.id}-${item.label}`}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveIdx(idx)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.2, ease: LUXURY_EASE }}
                      className={`relative overflow-hidden w-full text-left rounded-xl p-3 border transition-all flex items-center gap-3.5 cursor-pointer ${
                        selected
                          ? "bg-white border-[#141414] shadow-sm"
                          : "bg-white/60 border-[#E5E7EB] hover:bg-white"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-14 sm:w-24 sm:h-16 rounded-lg object-cover shrink-0 border border-[#E5E7EB]"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B7280] font-semibold">
                          0{idx + 1}
                        </span>
                        <span className="block text-xs sm:text-sm font-medium text-[#141414] line-clamp-2">
                          {item.label}
                        </span>
                      </div>
                      {selected && !paused && !reducedMotion && (
                        <motion.span
                          key={`prog-${activeCatIdx}-${safeIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#141414] origin-left"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {total > 1 && (
                <div className="flex items-center justify-between pt-2 border-t border-[#E5E7EB]">
                  <span className="text-xs font-medium text-[#6B7280]">
                    {activeCategory.label} · 0{safeIdx + 1} of 0{total}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous showcase item"
                      onClick={() => setActiveIdx((i) => (i - 1 + total) % total)}
                      className="w-9 h-9 rounded-full bg-white border border-[#D1D5DB] hover:border-[#141414] text-[#141414] flex items-center justify-center transition cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next showcase item"
                      onClick={() => setActiveIdx((i) => (i + 1) % total)}
                      className="w-9 h-9 rounded-full bg-white border border-[#D1D5DB] hover:border-[#141414] text-[#141414] flex items-center justify-center transition cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
