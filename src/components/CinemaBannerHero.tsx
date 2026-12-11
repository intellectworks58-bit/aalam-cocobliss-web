"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { LUXURY_EASE } from "./MotionPrimitives";

export interface CinemaSlide {
  image: string;
  alt: string;
  captionBadge: string;
}

interface CinemaBannerHeroProps {
  slides: CinemaSlide[];
  eyebrow: string;
  headline: React.ReactNode;
  scriptAccent?: string;
  subheadline: React.ReactNode;
  actions: React.ReactNode;
  theme?: "aalam" | "coco-bliss" | "portal";
  rightBadge?: React.ReactNode;
  stats?: { value: string; label: string }[];
}

export function CinemaBannerHero({
  slides,
  eyebrow,
  headline,
  scriptAccent,
  subheadline,
  actions,
  theme = "portal",
  rightBadge,
  stats,
}: CinemaBannerHeroProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 25 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const unsubX = smoothX.on("change", (vx) => {
      setParallaxOffset((prev) => ({ ...prev, x: (vx - 0.5) * -14 }));
    });
    const unsubY = smoothY.on("change", (vy) => {
      setParallaxOffset((prev) => ({ ...prev, y: (vy - 0.5) * -10 }));
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [smoothX, smoothY]);

  useEffect(() => {
    if (!playing || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [playing, slides.length]);

  const current = slides[index] ?? slides[0];
  const isCoco = theme === "coco-bliss";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full h-[78svh] min-h-[580px] max-h-[840px] overflow-hidden bg-[#241E1A] flex flex-col justify-between"
    >
      {/* FULL-SIZE CRISP KEN BURNS PHOTOGRAPH BACKDROP */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{
              opacity: 1,
              scale: index % 2 === 0 ? 1.01 : 1.07,
              x: parallaxOffset.x,
              y: parallaxOffset.y,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: LUXURY_EASE },
              scale: { duration: 6.2, ease: "easeOut" },
              x: { type: "tween", duration: 0.35 },
              y: { type: "tween", duration: 0.35 },
            }}
            className="absolute -inset-3 will-change-transform"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle atmospheric sunlight/mist shimmer (NEVER dims photo!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#C79A3B]/10 via-transparent to-white/10 mix-blend-soft-light animate-mist"
        />

        {/* Delicate Top Nav Feather Only + Soft Bottom Transition Feather */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#241E1A]/55 to-transparent"
        />
      </div>

      {/* Top Photographic Pill + Compact Controls (Center Frame 100% Open!) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-3">
        <motion.div
          key={current.captionBadge}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF3E3]/92 backdrop-blur-md border border-[#C79A3B]/55 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#7A1818] shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C79A3B]" />
          <span>{current.captionBadge}</span>
        </motion.div>

        <div className="flex items-center gap-2">
          {rightBadge}
          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-white">
            <button
              type="button"
              aria-label={playing ? "Pause banner slideshow" : "Play banner slideshow"}
              onClick={() => setPlaying((p) => !p)}
              className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer transition"
            >
              {playing ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setIndex((i) => (i - 1 + slides.length) % slides.length)
              }
              className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1">
              {index + 1}/{slides.length}
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer transition"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Floating Warm Brochure-Ivory Architectural Card */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7">
        <div
          className={`rounded-3xl ${
            isCoco ? "bg-[#FFFCE8]/93" : "bg-[#FAF3E3]/93"
          } backdrop-blur-xl border-2 border-[#C79A3B]/60 p-5 sm:p-7 shadow-[0_24px_60px_rgba(36,30,26,0.32)] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center`}
        >
          <div className="lg:col-span-8 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-[11px] uppercase tracking-[0.2em] font-bold ${
                  isCoco ? "text-[#295A36]" : "text-[#7A1818]"
                }`}
              >
                {eyebrow}
              </span>
              {scriptAccent && (
                <span className="font-script text-2xl sm:text-3xl text-[#8B5A2B] leading-none">
                  {scriptAccent}
                </span>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[#241E1A]">
              {headline}
            </h1>

            <div className="text-xs sm:text-sm text-[#5C5248] max-w-2xl leading-relaxed">
              {subheadline}
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">{actions}</div>
          </div>

          {/* Right Thumb Strip + Live Metrics */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-3.5 border-t lg:border-t-0 lg:border-l border-[#C79A3B]/30 pt-3 lg:pt-0 lg:pl-5">
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 w-full">
                {stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl bg-white/80 border border-[#C79A3B]/35 px-2.5 py-2 text-center"
                  >
                    <span
                      className={`block font-display text-lg sm:text-xl font-bold ${
                        isCoco ? "text-[#295A36]" : "text-[#7A1818]"
                      }`}
                    >
                      {st.value}
                    </span>
                    <span className="block text-[9px] sm:text-[10px] uppercase tracking-wider text-[#5C5248] font-semibold">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Filmstrip Thumbnails */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
              {slides.map((sl, i) => {
                const active = i === index;
                return (
                  <button
                    key={sl.image}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View slide ${sl.captionBadge}`}
                    className={`relative rounded-lg overflow-hidden transition-all shrink-0 cursor-pointer border-2 ${
                      active
                        ? isCoco
                          ? "w-14 h-9 border-[#295A36] shadow"
                          : "w-14 h-9 border-[#7A1818] shadow"
                        : "w-10 h-8 border-black/15 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={sl.image}
                      alt={sl.alt}
                      className="w-full h-full object-cover"
                    />
                    {active && playing && (
                      <motion.span
                        key={`prog-${index}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.5, ease: "linear" }}
                        className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left ${
                          isCoco ? "bg-[#295A36]" : "bg-[#7A1818]"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
