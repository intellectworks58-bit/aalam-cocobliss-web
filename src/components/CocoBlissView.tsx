"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Droplets,
  Eye,
  Film,
  Fingerprint,
  Flower2,
  Leaf,
  Lock,
  MapPin,
  Palmtree,
  Smartphone,
  Sun,
  Trophy,
  Waves,
  Wine,
} from "lucide-react";
import { COCO_BLISS_CONTENT, PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { CinemaBannerHero, type CinemaSlide } from "./CinemaBannerHero";
import { SitePanoramaGallery } from "./SitePanoramaGallery";
import { AnaikattiExploreCarousel } from "./AnaikattiExploreCarousel";
import {
  EditorialMarquee,
  LUXURY_EASE,
  OrnamentalRibbonHeader,
  Reveal,
  ScrollProgressBar,
} from "./MotionPrimitives";
import { BrochureDownloadShelf } from "./BrochureDownloadShelf";
import { EnquirySection } from "./EnquirySection";

const COCO_SLIDES: CinemaSlide[] = [
  {
    image: "/images/banners/coco-gate-palms.jpg",
    alt: "Coco Bliss Stone Archway Entrance Framed by Coconut Palms",
    captionBadge: "Coco Bliss Entrance · Mindful Living, Redefined",
  },
  {
    image: "/images/banners/coco-clubhouse-twilight.jpg",
    alt: "Coco Bliss Terracotta Club House Pavilion at Golden Hour",
    captionBadge: "The Club House Sanctuary",
  },
  {
    image: "/images/banners/coco-pool-sanctuary.jpg",
    alt: "Coco Bliss Timber-Decked Swimming Pool and Gardens",
    captionBadge: "Panoramic Teak-Deck Pool",
  },
  {
    image: "/images/banners/coco-luxury-villa.jpg",
    alt: "Coco Bliss EcoSerenity Two-Story Courtyard Luxury Villa",
    captionBadge: "EcoSerenity Luxury Villas",
  },
  {
    image: "/images/banners/aalam-valley-mist.jpg",
    alt: "Anaikatti Western Ghats Palm Valley & Misty Hills",
    captionBadge: "Anaikatti Western Ghats Foothills",
  },
];

export function CocoBlissView() {
  const { openBrochure, openEnquiry } = useAppModal();
  const [selectedShowcaseIdx, setSelectedShowcaseIdx] = useState(0);
  const [selectedAmenityGroupIdx, setSelectedAmenityGroupIdx] = useState(0);
  const [selectedEcoIdx, setSelectedEcoIdx] = useState(0);
  const [ecoPaused, setEcoPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeShowcase =
    COCO_BLISS_CONTENT.architecturalShowcases[selectedShowcaseIdx];
  const activeAmenityGroup =
    COCO_BLISS_CONTENT.amenityGroups[selectedAmenityGroupIdx];
  const ecoCommitments = COCO_BLISS_CONTENT.ecoCommitments;
  useEffect(() => {
    if (ecoPaused || prefersReducedMotion || ecoCommitments.length < 2) return;
    const timer = window.setTimeout(() => {
      setSelectedEcoIdx((current) => (current + 1) % ecoCommitments.length);
    }, 6200);
    return () => window.clearTimeout(timer);
  }, [ecoPaused, prefersReducedMotion, selectedEcoIdx, ecoCommitments.length]);

  const stepEco = (direction: -1 | 1) => {
    setSelectedEcoIdx(
      (current) =>
        (current + direction + ecoCommitments.length) % ecoCommitments.length
    );
  };

  return (
    <div className="site-page min-h-screen bg-white text-[#141414]">
      <ScrollProgressBar />

      {/* 1. COMPACT FULL-SIZE ANIMATED HERO BANNER */}
      <CinemaBannerHero
        theme="coco-bliss"
        minimal
        slides={COCO_SLIDES}
        eyebrow="K-RERA/PRJ/PKD/132/2025 · EcoSerenity Villas & Plots"
        scriptAccent="EcoSerenity Living"
        headline={
          <>
            Mindful Living,{" "}
            <span className="text-[#E6C46D]">Redefined.</span>
          </>
        }
        subheadline="Lush coconut palm sanctuaries, craft terracotta Club House, 9.00m solar-lit internal roads, and 151 RERA-registered residential plots across Blocks A & B in Anaikatti."
        stats={[
          { value: "151", label: "Total Plots" },
          { value: "73 / 78", label: "Block A & B" },
          { value: "12", label: "Amenities" },
        ]}
        rightBadge={
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E5E7EB] text-[11px] font-semibold tracking-wider text-[#141414] shadow-sm">
            K-RERA/PRJ/PKD/132/2025
          </span>
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => openEnquiry({ project: "Coco Bliss" })}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-[#F7F7F8] text-[#141414] text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm transition hover:scale-[1.02] cursor-pointer"
            >
              <span>Enquire Coco Bliss</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={PROJECTS["coco-bliss"].brochurePdfUrl}
              download={PROJECTS["coco-bliss"].brochureFilename}
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition hover:scale-[1.02]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => openBrochure("coco-bliss", 1)}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#E6C46D]" />
              <span>Preview 10 Spreads</span>
            </button>
          </>
        }
      />

      <EditorialMarquee
        items={[
          "K-RERA/PRJ/PKD/132/2025",
          "151 RESIDENTIAL PLOTS · BLOCK A & BLOCK B",
          "PLASTIC FREE ZONE · SOLAR STREET LIGHTS · AUTOMATED IRRIGATION",
          "TERRACOTTA CLUB HOUSE · SWIMMING POOL · TURF COURT",
          "FACE RECOGNITION & APP OTP ACCESS",
        ]}
      />

      {/* 2. IMAGE-LED ECO LIVING SHOWCASE */}
      <section
        onMouseEnter={() => setEcoPaused(true)}
        onMouseLeave={() => setEcoPaused(false)}
        className="overflow-hidden border-b border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mx-auto max-w-7xl space-y-7 sm:space-y-8">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78806F]">
              Conscious Living · Coco Bliss
            </span>
            <h2 className="font-display text-2xl font-semibold leading-tight text-[#141414] sm:text-4xl">
              A lighter footprint, naturally.
            </h2>
            <p className="text-xs leading-relaxed text-[#6B7280] sm:text-sm">
              Thoughtful details that care for the Anaikatti landscape and make everyday living feel effortless.
            </p>
          </div>

          <div className="flex items-center justify-center gap-1 border-b border-[#E5E7EB] sm:gap-5">
            {ecoCommitments.map((eco, idx) => {
              const tabLabels = ["Plastic-free", "Solar-lit", "Water-wise"];
              const selected = idx === selectedEcoIdx;
              return (
                <button
                  key={eco.title}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedEcoIdx(idx)}
                  className={`relative flex-1 cursor-pointer px-2 pb-3 pt-2 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors sm:flex-none sm:px-4 sm:text-[11px] sm:tracking-[0.16em] ${
                    selected ? "text-[#141414]" : "text-[#9CA3AF] hover:text-[#4B5563]"
                  }`}
                >
                  {tabLabels[idx]}
                  {selected && (
                    <motion.span
                      layoutId="coco-eco-tab"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="absolute inset-x-2 -bottom-px h-[2px] bg-[#7A6848] sm:inset-x-4"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[0.92fr_1.16fr_0.92fr] md:gap-5">
              {([-1, 0, 1] as const).map((offset) => {
                const ecoIndex =
                  (selectedEcoIdx + offset + ecoCommitments.length) % ecoCommitments.length;
                const eco = ecoCommitments[ecoIndex];
                const selected = offset === 0;
                const Icon = ecoIndex === 0 ? Leaf : ecoIndex === 1 ? Sun : Droplets;

                return (
                  <motion.button
                    key={`${offset}-${eco.title}`}
                    type="button"
                    aria-label={`Show ${eco.title}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedEcoIdx(ecoIndex)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                    animate={{
                      opacity: selected ? 1 : 0.72,
                      y: 0,
                      scale: selected ? 1 : 0.94,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4, scale: selected ? 1.01 : 0.96 }}
                    transition={{ duration: 0.5, delay: Math.abs(offset) * 0.06, ease: LUXURY_EASE }}
                    className={`group relative isolate w-full cursor-pointer overflow-hidden rounded-2xl bg-[#263126] text-left shadow-[0_18px_42px_rgba(17,24,39,0.14)] md:block ${
                      selected
                        ? "h-[330px] sm:h-[360px] lg:h-[390px]"
                        : "hidden h-[250px] sm:h-[280px] lg:h-[310px]"
                    }`}
                  >
                    <motion.img
                      src={eco.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      animate={prefersReducedMotion ? undefined : { scale: selected ? 1 : 1.035 }}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
                      transition={{ duration: 0.8, ease: LUXURY_EASE }}
                      className="absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#10140F]/90 via-[#10140F]/18 to-black/5" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-5 sm:top-5">
                      <Icon className="h-3.5 w-3.5 text-[#E5D4A3]" />
                      0{ecoIndex + 1} / 03
                    </span>
                    <span className="absolute inset-x-4 bottom-4 rounded-xl border border-white/35 bg-white/95 px-4 py-3 text-[#141414] shadow-sm backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:px-5 sm:py-4">
                      <span className="block font-display text-base font-semibold sm:text-lg">
                        {eco.title}
                      </span>
                      <span className="mt-1 block text-[11px] leading-relaxed text-[#5D625B] sm:text-xs">
                        {eco.desc}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#6B7280]">
              <button
                type="button"
                aria-label="Previous sustainability feature"
                onClick={() => stepEco(-1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D1D5DB] text-[#141414] transition hover:border-[#7A6848] hover:bg-[#F7F7F8]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-14 text-center font-sans tabular-nums tracking-[0.14em]">
                0{selectedEcoIdx + 1} <span className="text-[#C4C7C1]">/</span> 0{ecoCommitments.length}
              </span>
              <button
                type="button"
                aria-label="Next sustainability feature"
                onClick={() => stepEco(1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D1D5DB] text-[#141414] transition hover:border-[#7A6848] hover:bg-[#F7F7F8]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F7F7F8] px-5 py-4 sm:flex-row sm:px-6">
            <img
              src={PROJECTS["coco-bliss"].logoImage}
              alt="Coco Bliss EcoSerenity logo"
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-[11px] sm:text-left sm:text-xs">
              <div>
                <span className="block font-semibold text-[#141414]">
                  K-RERA/PRJ/PKD/132/2025
                </span>
                <span className="text-[#6B7280]">www.rera.kerala.gov.in</span>
              </div>
              <div>
                <span className="block font-semibold text-[#141414]">
                  Block A (73) &amp; Block B (78)
                </span>
                <span className="text-[#6B7280]">1,845 – 5,605 Sq.Ft Plots</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ANAIKATTI & PALM AERIAL SPLIT */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#6B7280]">
              <MapPin className="w-4 h-4 text-[#141414]" />
              <span>Why Anaikatti · Nature &amp; Investment</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414] leading-tight">
              Nature&apos;s Masterpiece &amp; Smart Growth Value
            </h2>
            <div className="space-y-3 pt-1">
              {COCO_BLISS_CONTENT.whyAnaikatti.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl bg-[#F7F7F8] border border-[#E5E7EB] p-4 flex items-start gap-3"
                >
                  <Compass className="w-5 h-5 text-[#141414] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141414]">
                      {pt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-md">
              <img
                src="/images/coco-bliss/crops/palm-aerial.jpg"
                alt="Coco Bliss Coconut Palm Estate Aerial View"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm">
              <img
                src="/images/coco-bliss/crops/isometric-master.jpg"
                alt="Coco Bliss 3D Architectural Masterplan"
                className="w-full h-52 object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. ARCHITECTURAL SHOWCASE TRIO: CLUBHOUSE · POOL · VILLA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F7F8] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#6B7280]">
                Crafted Spaces &amp; Rental Income
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414]">
                Club House, Pool &amp; Courtyard Villas
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-full border border-[#E5E7EB] shadow-sm">
              {COCO_BLISS_CONTENT.architecturalShowcases.map((sc, i) => (
                <button
                  key={sc.title}
                  type="button"
                  onClick={() => setSelectedShowcaseIdx(i)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedShowcaseIdx === i
                      ? "bg-[#141414] text-white shadow-sm"
                      : "text-[#6B7280] hover:text-[#141414]"
                  }`}
                >
                  {sc.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeShowcase.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center rounded-2xl bg-white text-[#141414] border border-[#E5E7EB] p-5 sm:p-7 shadow-sm"
            >
              <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E5E7EB]">
                <img
                  src={activeShowcase.image}
                  alt={activeShowcase.title}
                  className="w-full h-64 sm:h-[380px] object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-3.5">
                <span className="text-xs uppercase tracking-[0.18em] text-[#6B7280] font-semibold">
                  {activeShowcase.subtitle}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141414]">
                  {activeShowcase.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {activeShowcase.desc}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <img
                    src="/images/coco-bliss/crops/villa-veranda.jpg"
                    alt="Coco Bliss Villa Veranda"
                    className="rounded-xl h-24 w-full object-cover border border-[#E5E7EB]"
                  />
                  <img
                    src="/images/coco-bliss/crops/villa-pergola.jpg"
                    alt="Coco Bliss Brick Pergola Gate"
                    className="rounded-xl h-24 w-full object-cover border border-[#E5E7EB]"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. REAL SITE DRONE PANORAMAS */}
      <SitePanoramaGallery accent="coco-bliss" />

      {/* 7. 12 NUMBERED AMENITIES & SECURITY (CLEAN WHITE & LIGHT GRAY) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white text-[#141414]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <OrnamentalRibbonHeader title="Numbered Amenities & Lifestyle" />
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414]">
                Amenities Across Every Mood
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-[#F7F7F8] p-1.5 rounded-full border border-[#E5E7EB]">
              {COCO_BLISS_CONTENT.amenityGroups.map((grp, idx) => (
                <button
                  key={grp.category}
                  type="button"
                  onClick={() => setSelectedAmenityGroupIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedAmenityGroupIdx === idx
                      ? "bg-[#141414] text-white shadow-sm"
                      : "text-[#6B7280] hover:text-[#141414]"
                  }`}
                >
                  {grp.category}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeAmenityGroup.category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {activeAmenityGroup.items.map((am, i) => {
                const Icon =
                  selectedAmenityGroupIdx === 0
                    ? i === 0
                      ? Waves
                      : Flower2
                    : selectedAmenityGroupIdx === 1
                    ? i === 0
                      ? Film
                      : Wine
                    : Trophy;
                return (
                  <motion.article
                    key={`${am.num}-${am.title}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    transition={{ duration: 0.48, delay: i * 0.07, ease: LUXURY_EASE }}
                    className="group relative isolate min-h-[260px] overflow-hidden rounded-2xl bg-[#233127] shadow-[0_16px_38px_rgba(17,24,39,0.14)] sm:min-h-[280px]"
                  >
                    <motion.img
                      src={am.image}
                      alt={am.alt}
                      loading="lazy"
                      decoding="async"
                      animate={prefersReducedMotion ? undefined : { scale: 1 }}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                      transition={{ duration: 0.8, ease: LUXURY_EASE }}
                      className="absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#10140F]/95 via-[#10140F]/35 to-black/10 transition-colors duration-500 group-hover:from-[#10140F]/90" />

                    <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-5 sm:top-5">
                      <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 font-sans text-[10px] font-semibold tracking-[0.14em] text-white backdrop-blur-md">
                        {am.num} / 12
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="absolute inset-x-4 bottom-4 text-white sm:inset-x-5 sm:bottom-5">
                      <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-white/70">
                        Coco Bliss · Amenity {am.num}
                      </span>
                      <h3 className="font-display text-lg font-semibold leading-snug sm:text-xl">
                        {am.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
                        {am.desc}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <Reveal>
            <div className="rounded-2xl bg-[#F7F7F8] border border-[#E5E7EB] p-6 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#6B7280]">
                  Manicured Gardens &amp; Outdoor Sports
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141414] mt-0.5">
                  Turf Court, Children&apos;s Play Park &amp; Avenues
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <img
                  src="/images/coco-bliss/crops/turf-court.jpg"
                  alt="Coco Bliss Aerial Turf Court"
                  className="rounded-xl h-40 w-full object-cover border border-[#E5E7EB]"
                />
                <img
                  src="/images/coco-bliss/crops/manicured-lawn.jpg"
                  alt="Manicured Gardens and Gazebo"
                  className="rounded-xl h-40 w-full object-cover border border-[#E5E7EB]"
                />
                <img
                  src="/images/coco-bliss/crops/play-area.jpg"
                  alt="Children Play Zone"
                  className="rounded-xl h-40 w-full object-cover border border-[#E5E7EB]"
                />
                <img
                  src="/images/coco-bliss/crops/kids-park.jpg"
                  alt="Landscaped Play Park"
                  className="rounded-xl h-40 w-full object-cover border border-[#E5E7EB]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl bg-[#141414] text-white p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#D1D5DB]">
                    Exclusive Privacy &amp; Advanced Security
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                    Smart Biometric &amp; OTP Access Control
                  </h3>
                </div>
                <Palmtree className="w-7 h-7 text-[#D1D5DB]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {COCO_BLISS_CONTENT.securityFeatures.map((sec, idx) => {
                  const Icon =
                    idx === 0
                      ? Eye
                      : idx === 1
                      ? Lock
                      : idx === 2
                      ? Fingerprint
                      : Smartphone;
                  return (
                    <div
                      key={sec.title}
                      className="rounded-xl bg-white/8 border border-white/12 p-4.5 space-y-2"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-white">
                        {sec.title}
                      </h4>
                      <p className="text-xs text-white/75 leading-relaxed">
                        {sec.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. EXPLORE AROUND ANAIKATTI */}
      <AnaikattiExploreCarousel />

      {/* 9. BROCHURE DOWNLOAD SHELF */}
      <BrochureDownloadShelf featuredProject="coco-bliss" />

      {/* 9. DIRECT ENQUIRY DESK */}
      <EnquirySection defaultProject="Coco Bliss" />
    </div>
  );
}
