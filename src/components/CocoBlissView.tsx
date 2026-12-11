"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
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
  SpotlightTiltCard,
  StaggerGrid,
  staggerItemVariant,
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

  const activeShowcase =
    COCO_BLISS_CONTENT.architecturalShowcases[selectedShowcaseIdx];
  const activeAmenityGroup =
    COCO_BLISS_CONTENT.amenityGroups[selectedAmenityGroupIdx];

  return (
    <div className="site-page min-h-screen bg-white text-[#141414]">
      <ScrollProgressBar />

      {/* 1. COMPACT FULL-SIZE ANIMATED HERO BANNER */}
      <CinemaBannerHero
        theme="coco-bliss"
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

      {/* 2. SUSTAINABLE COMMITMENTS + BRAND RERA EMBLEM */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F7F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E7EB] shadow-sm">
            <img
              src={PROJECTS["coco-bliss"].logoImage}
              alt="Coco Bliss EcoSerenity Logo"
              className="h-14 w-auto object-contain"
            />
            <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
              <div>
                <span className="font-sans tabular-nums text-base sm:text-lg font-semibold text-[#141414] block">
                  K-RERA/PRJ/PKD/132/2025
                </span>
                <span className="text-[#6B7280]">www.rera.kerala.gov.in</span>
              </div>
              <div>
                <span className="font-sans tabular-nums text-base sm:text-lg font-semibold text-[#141414] block">
                  Block A (73) &amp; Block B (78)
                </span>
                <span className="text-[#6B7280]">1,845 – 5,605 Sq.Ft Plots</span>
              </div>
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COCO_BLISS_CONTENT.ecoCommitments.map((eco, i) => {
              const Icon = i === 0 ? Leaf : i === 1 ? Sun : Droplets;
              return (
                <motion.div key={eco.title} variants={staggerItemVariant}>
                  <SpotlightTiltCard className="h-full rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-2.5 shadow-sm">
                    <div className="w-11 h-11 rounded-xl bg-[#F7F7F8] border border-[#E5E7EB] text-[#141414] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#141414]">
                      {eco.title}
                    </h2>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {eco.desc}
                    </p>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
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
                  <SpotlightTiltCard
                    key={`${am.num}-${am.title}`}
                    className="rounded-2xl bg-[#F7F7F8] border border-[#E5E7EB] p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-sans tabular-nums text-2xl font-semibold text-[#141414]">
                        {am.num}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] text-[#141414] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141414]">
                      {am.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {am.desc}
                    </p>
                  </SpotlightTiltCard>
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
