"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
  minimal?: boolean;
}

interface SlideSlot {
  slideIndex: number;
  seq: number;
}

interface HeroDeckState {
  frontSlot: "A" | "B";
  slotA: SlideSlot;
  slotB: SlideSlot | null;
}

const SLIDE_DURATION_MS = 6000;
const SLIDE_DURATION_S = SLIDE_DURATION_MS / 1000;

const KEN_BURNS_TRAJECTORIES = [
  {
    from: { scale: 1.02, x: "-1.2%", y: "0.7%" },
    to: { scale: 1.11, x: "1.2%", y: "-0.7%" },
  },
  {
    from: { scale: 1.11, x: "1.3%", y: "-0.6%" },
    to: { scale: 1.02, x: "-1.2%", y: "0.7%" },
  },
  {
    from: { scale: 1.02, x: "0.8%", y: "0.9%" },
    to: { scale: 1.11, x: "-1.0%", y: "-0.8%" },
  },
  {
    from: { scale: 1.1, x: "-1.3%", y: "-0.5%" },
    to: { scale: 1.02, x: "1.1%", y: "0.7%" },
  },
];

export function CinemaBannerHero({
  slides,
  eyebrow,
  headline,
  scriptAccent,
  subheadline,
  actions,
  theme: _theme = "portal",
  rightBadge,
  stats,
  minimal = false,
}: CinemaBannerHeroProps) {
  void _theme;
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [deck, setDeck] = useState<HeroDeckState>({
    frontSlot: "A",
    slotA: { slideIndex: 0, seq: 0 },
    slotB: null,
  });
  const [playing, setPlaying] = useState(true);

  const activeSlot = deck.frontSlot === "A" ? deck.slotA : (deck.slotB ?? deck.slotA);
  const index = activeSlot.slideIndex % Math.max(slides.length, 1);
  const current = slides[index] ?? slides[0];

  const transitionDeck = (prev: HeroDeckState, targetIndex: number): HeroDeckState => {
    const currentFront =
      prev.frontSlot === "A" ? prev.slotA : (prev.slotB ?? prev.slotA);
    if (currentFront.slideIndex === targetIndex) return prev;
    const nextSeq = currentFront.seq + 1;
    if (prev.frontSlot === "A") {
      return {
        frontSlot: "B",
        slotA: prev.slotA,
        slotB: { slideIndex: targetIndex, seq: nextSeq },
      };
    }
    return {
      frontSlot: "A",
      slotA: { slideIndex: targetIndex, seq: nextSeq },
      slotB: prev.slotB,
    };
  };

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (slides.length <= 1) return;
      const normalized =
        ((targetIndex % slides.length) + slides.length) % slides.length;
      setDeck((prev) => transitionDeck(prev, normalized));
    },
    [slides.length]
  );

  // Preload all hero slides cleanly so dissolves never stall on network decode
  useEffect(() => {
    if (typeof window === "undefined") return;
    slides.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.image;
    });
  }, [slides]);

  // Synchronized slide timer: resets cleanly after manual navigation or pause/resume
  useEffect(() => {
    if (!playing || slides.length <= 1) return;
    const timer = setTimeout(() => {
      setDeck((prev) => {
        const currentFront =
          prev.frontSlot === "A" ? prev.slotA : (prev.slotB ?? prev.slotA);
        return transitionDeck(prev, (currentFront.slideIndex + 1) % slides.length);
      });
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [playing, slides.length, activeSlot.seq]);

  // Zero-rerender GPU mouse parallax
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 24 });
  const parallaxX = useTransform(smoothX, [0, 1], [16, -16]);
  const parallaxY = useTransform(smoothY, [0, 1], [10, -10]);

  // Fixed-depth scroll parallax (smooth across desktop & mobile Safari/Chrome)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scrollBgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const scrollCardY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const renderSlideLayer = (slot: SlideSlot | null, isFront: boolean) => {
    if (!slot) return null;
    const slide = slides[slot.slideIndex] ?? slides[0];
    if (!slide) return null;
    const trajectory =
      KEN_BURNS_TRAJECTORIES[slot.slideIndex % KEN_BURNS_TRAJECTORIES.length];

    return (
      <motion.div
        key={slot.seq}
        initial={slot.seq === 0 ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: LUXURY_EASE }}
        style={{ zIndex: isFront ? 2 : 1 }}
        className="absolute inset-0 will-change-[opacity]"
      >
        <motion.div
          initial={reducedMotion ? false : trajectory.from}
          animate={
            reducedMotion
              ? { scale: 1, x: "0%", y: "0%" }
              : trajectory.to
          }
          transition={{ duration: 8.2, ease: "linear" }}
          className="absolute -inset-6 will-change-transform"
        >
          <img
            src={slide.image}
            alt={slide.alt}
            fetchPriority={slot.slideIndex === 0 ? "high" : "auto"}
            decoding="async"
            className="w-full h-full object-cover object-[center_42%]"
          />
        </motion.div>
      </motion.div>
    );
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full overflow-hidden bg-[#241E1A] flex flex-col ${
        minimal
          ? "min-h-[560px] sm:min-h-[620px] lg:h-[78svh] lg:min-h-[620px] lg:max-h-[820px]"
          : "min-h-[680px] sm:min-h-[660px] lg:h-[86svh] lg:min-h-[680px] lg:max-h-[900px] justify-between gap-24 sm:gap-12"
      }`}
    >
      {/* FULL-SIZE CRISP KEN BURNS + SCROLL/MOUSE PARALLAX BACKDROP */}
      <motion.div
        style={reducedMotion ? undefined : { y: scrollBgY, scale: scrollBgScale }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <motion.div
          style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
          className="absolute -inset-4 will-change-transform"
        >
          {renderSlideLayer(deck.slotA, deck.frontSlot === "A")}
          {renderSlideLayer(deck.slotB, deck.frontSlot === "B")}
        </motion.div>

        {/* Subtle golden-hour sunbeam bloom & drifting Western Ghats mist */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/4 -left-1/4 w-[80%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(247,208,122,0.22)_0%,transparent_65%)] mix-blend-screen animate-sunray"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-tr from-transparent via-white/10 to-[#E6C46D]/14 mix-blend-soft-light animate-mist"
        />

        {/* Delicate Top Nav Readability Feather + Deep Bottom Atmospheric Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#120E0C]/88 via-[#120E0C]/45 to-transparent"
        />
      </motion.div>

      {/* Top Photographic Pill + Compact Controls (Center Architectural Frame Open!) */}
      {!minimal && (
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.captionBadge}
            initial={reducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[11px] uppercase tracking-[0.16em] font-medium text-white shadow-sm"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#E6C46D]"
            />
            <span>{current.captionBadge}</span>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          {rightBadge}
          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/25 text-white shadow-md">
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
              onClick={() => goToSlide(index - 1)}
              className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1 tabular-nums">
              {index + 1}/{slides.length}
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(index + 1)}
              className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer transition"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Bottom Transparent Frosted-Glass Architectural Overlay */}
      <motion.div
        style={reducedMotion ? undefined : { y: scrollCardY }}
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className={
          minimal
            ? "relative z-20 flex flex-1 items-end justify-end max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pb-16 lg:pb-20"
            : "relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-8"
        }
      >
        <div
          className={
            minimal
              ? "relative w-full grid grid-cols-1 justify-items-end"
              : "relative overflow-hidden rounded-2xl bg-black/30 backdrop-blur-md border border-white/18 p-5 sm:p-6 lg:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
          }
        >
          {/* Animated Slide Timer Progress Line Along Top Border */}
          {!minimal && playing && slides.length > 1 && !reducedMotion && (
            <motion.span
              key={`hero-bar-${activeSlot.seq}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDE_DURATION_S, ease: "linear" }}
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#E6C46D]"
            />
          )}

          <div
            className={
              minimal
                ? "w-full max-w-[36rem] space-y-4 text-right"
                : "lg:col-span-8 space-y-2.5"
            }
          >
            {!minimal && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E6C46D]">
                  {eyebrow}
                </span>
                {scriptAccent && (
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/75 font-medium border-l border-white/25 pl-2.5">
                    {scriptAccent}
                  </span>
                )}
              </div>
            )}

            {minimal ? (
              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.1] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]"
              >
                {headline}
              </motion.h1>
            ) : (
              <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-[1.08] text-white">
                {headline}
              </h1>
            )}

            {!minimal && (
              <div className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
                {subheadline}
              </div>
            )}

            {minimal ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: LUXURY_EASE }}
                className="flex flex-wrap justify-end gap-2.5 sm:gap-3"
              >
                {actions}
              </motion.div>
            ) : (
              <div className="flex flex-wrap gap-3 pt-2">{actions}</div>
            )}
          </div>

          {/* Right Thumb Strip + Live Metrics */}
          {!minimal && <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-3.5 border-t lg:border-t-0 lg:border-l border-white/15 pt-3.5 lg:pt-0 lg:pl-5">
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 w-full">
                {stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/18 px-2.5 py-2.5 text-center"
                  >
                    <span className="block font-sans tabular-nums text-lg sm:text-xl font-semibold tracking-tight text-white">
                      {st.value}
                    </span>
                    <span className="block text-[9px] sm:text-[10px] uppercase tracking-wider text-white/75 font-medium mt-0.5">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Filmstrip Thumbnails */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5">
              {slides.map((sl, i) => {
                const active = i === index;
                return (
                  <button
                    key={sl.image}
                    type="button"
                    onClick={() => goToSlide(i)}
                    aria-label={`View slide ${sl.captionBadge}`}
                    className={`relative rounded-lg overflow-hidden transition-all shrink-0 cursor-pointer border-2 ${
                      active
                        ? "w-14 h-9 border-[#E6C46D] shadow-md scale-[1.03]"
                        : "w-10 h-8 border-white/25 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={sl.image}
                      alt={sl.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    {active && playing && !reducedMotion && (
                      <motion.span
                        key={`prog-${activeSlot.seq}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_DURATION_S, ease: "linear" }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#E6C46D]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>}
        </div>
      </motion.div>
    </section>
  );
}
