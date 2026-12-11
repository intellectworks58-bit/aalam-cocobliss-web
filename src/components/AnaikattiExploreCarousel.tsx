"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass, MapPin } from "lucide-react";
import { LUXURY_EASE } from "./MotionPrimitives";

interface NearbyPlace {
  id: string;
  name: string;
  distance: string;
  highlight: string;
  image: string;
}

const ANAIKATTI_NEARBY_PLACES: NearbyPlace[] = [
  {
    id: "siruvani-falls",
    name: "Siruvani Waterfalls",
    distance: "15 km · 25 min",
    highlight: "Sweet-Water Forest Cascades",
    image: "/images/explore/siruvani-waterfalls.jpg",
  },
  {
    id: "sacon-bird",
    name: "SACON Sanctuary",
    distance: "9 km · 15 min",
    highlight: "55-Acre Avian & Eco Trail",
    image: "/images/banners/aalam-sanctuary-mist-bowl.jpg",
  },
  {
    id: "silent-valley",
    name: "Silent Valley Park",
    distance: "35 km · 55 min",
    highlight: "UNESCO Evergreen Rainforest",
    image: "/images/explore/silent-valley.jpg",
  },
  {
    id: "agali-bridge",
    name: "Agali River Bridge",
    distance: "18 km · 30 min",
    highlight: "Siruvani Suspension Crossing",
    image: "/images/aalam/crops/ghats-artwork.jpg",
  },
  {
    id: "kovai-kutralam",
    name: "Kovai Kutralam",
    distance: "19 km · 35 min",
    highlight: "Boluvampatti Reserve Falls",
    image: "/images/banners/coco-gate-palms.jpg",
  },
];

const AUTO_ADVANCE_MS = 5000;

export function AnaikattiExploreCarousel() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const total = ANAIKATTI_NEARBY_PLACES.length;

  const stepSlide = (delta: 1 | -1) => {
    setDirection(delta);
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, paused, reducedMotion, total]);

  const getPlace = (offset: number) =>
    ANAIKATTI_NEARBY_PLACES[((activeIndex + offset) % total + total) % total];

  const leftPlace = getPlace(-1);
  const centerPlace = getPlace(0);
  const rightPlace = getPlace(1);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#E5E7EB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Centered Title & Subtitle */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414] leading-tight">
            Explore Around Anaikatti
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
            Discover misty rainforests, sweet-water cascades, and serene river trails just minutes from AALAM &amp; Coco Bliss.
          </p>
        </div>

        {/* Animated Tilted 3-Card Fan Carousel */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-7 py-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {/* Left Tilted Card */}
            <motion.button
              key={`left-${leftPlace.id}`}
              type="button"
              onClick={() => stepSlide(-1)}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: direction * 60, rotate: -6, scale: 0.9 }
              }
              animate={{ opacity: 0.78, x: 0, rotate: -3, scale: 0.94 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, x: direction * -60, scale: 0.88 }
              }
              whileHover={{ opacity: 0.95, scale: 0.96 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
              className="hidden md:block w-[270px] lg:w-[300px] aspect-[3/4] relative rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-md shrink-0 cursor-pointer text-left origin-bottom-right"
            >
              <img
                src={leftPlace.image}
                alt={leftPlace.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-white/15" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E7EB] text-[11px] font-medium text-[#141414] shadow-sm">
                <Compass className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>{leftPlace.distance}</span>
              </div>

              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-3 shadow-sm border border-[#E5E7EB]">
                <div className="flex items-center gap-1.5 text-xs text-[#141414] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                  <span className="font-semibold">{leftPlace.name}</span>
                  <span className="text-[#D1D5DB]">|</span>
                  <span className="text-[#6B7280] truncate">{leftPlace.highlight}</span>
                </div>
              </div>
            </motion.button>

            {/* Center Upright Active Card */}
            <motion.div
              key={`center-${centerPlace.id}`}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: direction * 90, rotate: direction * 3, scale: 0.94 }
              }
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, x: direction * -90, rotate: direction * -3, scale: 0.94 }
              }
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="relative z-10 w-[290px] sm:w-[320px] lg:w-[340px] aspect-[3/4] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-[0_24px_60px_rgba(17,24,39,0.16)] shrink-0 bg-[#F7F7F8]"
            >
              <motion.img
                key={`img-${centerPlace.id}`}
                src={centerPlace.image}
                alt={centerPlace.name}
                initial={reducedMotion ? false : { scale: 1.07 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5, ease: "easeOut" }}
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E7EB] text-xs font-medium text-[#141414] shadow-sm">
                <Compass className="w-3.5 h-3.5 text-[#141414]" />
                <span>{centerPlace.distance}</span>
              </div>

              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-white/95 backdrop-blur-sm px-4 py-3 shadow-md border border-[#E5E7EB] space-y-2">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#141414] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                  <span className="font-semibold">{centerPlace.name}</span>
                  <span className="text-[#D1D5DB]">|</span>
                  <span className="text-[#6B7280] text-xs truncate">
                    {centerPlace.highlight}
                  </span>
                </div>
                {!paused && !reducedMotion && (
                  <div className="h-[2px] w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                    <motion.div
                      key={`bar-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                      className="h-full bg-[#141414] origin-left"
                    />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Tilted Card */}
            <motion.button
              key={`right-${rightPlace.id}`}
              type="button"
              onClick={() => stepSlide(1)}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: direction * 60, rotate: 6, scale: 0.9 }
              }
              animate={{ opacity: 0.78, x: 0, rotate: 3, scale: 0.94 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, x: direction * -60, scale: 0.88 }
              }
              whileHover={{ opacity: 0.95, scale: 0.96 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
              className="hidden md:block w-[270px] lg:w-[300px] aspect-[3/4] relative rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-md shrink-0 cursor-pointer text-left origin-bottom-left"
            >
              <img
                src={rightPlace.image}
                alt={rightPlace.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-white/15" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E7EB] text-[11px] font-medium text-[#141414] shadow-sm">
                <Compass className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>{rightPlace.distance}</span>
              </div>

              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-3 shadow-sm border border-[#E5E7EB]">
                <div className="flex items-center gap-1.5 text-xs text-[#141414] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                  <span className="font-semibold">{rightPlace.name}</span>
                  <span className="text-[#D1D5DB]">|</span>
                  <span className="text-[#6B7280] truncate">{rightPlace.highlight}</span>
                </div>
              </div>
            </motion.button>
          </AnimatePresence>
        </div>

        {/* Circular Slide Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous nearby place"
            onClick={() => stepSlide(-1)}
            className="w-10 h-10 rounded-full border border-[#D1D5DB] hover:border-[#141414] hover:bg-[#F7F7F8] text-[#141414] flex items-center justify-center transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next nearby place"
            onClick={() => stepSlide(1)}
            className="w-10 h-10 rounded-full border border-[#D1D5DB] hover:border-[#141414] hover:bg-[#F7F7F8] text-[#141414] flex items-center justify-center transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
