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
  Sparkles,
  Sun,
  Trophy,
  Waves,
  Wine,
} from "lucide-react";
import { COCO_BLISS_CONTENT, PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { CinemaBannerHero, type CinemaSlide } from "./CinemaBannerHero";
import { SitePanoramaGallery } from "./SitePanoramaGallery";
import {
  EditorialMarquee,
  FullBleedAnimatedBackdrop,
  LUXURY_EASE,
  OrnamentalRibbonHeader,
  Reveal,
  ScrollProgressBar,
  SpotlightTiltCard,
  StaggerGrid,
  staggerItemVariant,
} from "./MotionPrimitives";
import { PlotExplorer } from "./PlotExplorer";
import { BrochureDownloadShelf } from "./BrochureDownloadShelf";
import { EnquirySection } from "./EnquirySection";

const COCO_SLIDES: CinemaSlide[] = [
  {
    image: "/images/coco-bliss/crops/gate.jpg",
    alt: "Coco Bliss Stone Archway Entrance",
    captionBadge: "Coco Bliss Entrance · Mindful Living, Redefined",
  },
  {
    image: "/images/site/site-valley-panorama.jpg",
    alt: "Coco Bliss Palm Valley & Highland Horizon Aerial",
    captionBadge: "Drone Panorama · Coconut Groves & Plots",
  },
  {
    image: "/images/coco-bliss/crops/clubhouse.jpg",
    alt: "Coco Bliss Terracotta Club House",
    captionBadge: "The Club House Sanctuary",
  },
  {
    image: "/images/coco-bliss/crops/swimming-pool.jpg",
    alt: "Coco Bliss Timber-Decked Swimming Pool",
    captionBadge: "Panoramic Deck Pool",
  },
  {
    image: "/images/coco-bliss/crops/luxury-villa.jpg",
    alt: "Coco Bliss Courtyard Luxury Villa",
    captionBadge: "EcoSerenity Luxury Villas",
  },
  {
    image: "/images/site/site-mist-bowl.jpg",
    alt: "Misty Mountain Estate Envelope",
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
    <div className="min-h-screen bg-[#FFFCE8] text-[#241E1A] coco-texture">
      <ScrollProgressBar colorClass="from-[#295A36] via-[#D3A84C] to-[#B65234]" />

      {/* 1. COMPACT FULL-SIZE ANIMATED HERO BANNER */}
      <CinemaBannerHero
        theme="coco-bliss"
        slides={COCO_SLIDES}
        eyebrow="K-RERA/PRJ/PKD/132/2025 · EcoSerenity Villas & Plots"
        scriptAccent="EcoSerenity Living"
        headline={
          <>
            Mindful Living,{" "}
            <span className="italic text-[#295A36]">Redefined.</span>
          </>
        }
        subheadline="Lush coconut palm sanctuaries, craft terracotta Club House, 9.00m solar-lit internal roads, and 151 RERA-registered residential plots across Blocks A & B in Anaikatti."
        stats={[
          { value: "151", label: "Total Plots" },
          { value: "73 / 78", label: "Block A & B" },
          { value: "12", label: "Amenities" },
        ]}
        rightBadge={
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#295A36] border border-[#D3A84C]/60 text-[11px] font-semibold tracking-wider text-white shadow">
            K-RERA/PRJ/PKD/132/2025
          </span>
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => openEnquiry({ project: "Coco Bliss" })}
              className="px-5 py-2.5 rounded-full bg-[#295A36] hover:bg-[#1E4728] border border-[#D3A84C]/60 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition hover:scale-[1.02] cursor-pointer"
            >
              <span>Enquire Coco Bliss</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={PROJECTS["coco-bliss"].brochurePdfUrl}
              download={PROJECTS["coco-bliss"].brochureFilename}
              className="px-5 py-2.5 rounded-full bg-[#D3A84C] hover:bg-[#e1b85d] text-[#241E1A] text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition hover:scale-[1.02]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => openBrochure("coco-bliss", 1)}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F7F1D5] border border-[#D3A84C]/55 text-[#241E1A] text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#295A36]" />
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
        bgClass="bg-[#295A36] text-[#FFFCE8] border-y border-[#D3A84C]/45"
      />

      {/* 2. SUSTAINABLE COMMITMENTS + BRAND RERA EMBLEM */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F1D5] border-b border-[#D3A84C]/35">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/90 rounded-3xl p-5 sm:p-6 border border-[#295A36]/25 shadow-sm">
            <img
              src={PROJECTS["coco-bliss"].logoImage}
              alt="Coco Bliss EcoSerenity Logo"
              className="h-14 w-auto object-contain"
            />
            <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
              <div>
                <span className="font-display text-lg font-bold text-[#295A36] block">
                  K-RERA/PRJ/PKD/132/2025
                </span>
                <span className="text-[#5C5248]">www.rera.kerala.gov.in</span>
              </div>
              <div>
                <span className="font-display text-lg font-bold text-[#563826] block">
                  Block A (73) &amp; Block B (78)
                </span>
                <span className="text-[#5C5248]">1,845 – 5,605 Sq.Ft Plots</span>
              </div>
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COCO_BLISS_CONTENT.ecoCommitments.map((eco, i) => {
              const Icon = i === 0 ? Leaf : i === 1 ? Sun : Droplets;
              return (
                <motion.div key={eco.title} variants={staggerItemVariant}>
                  <SpotlightTiltCard
                    glowColor="rgba(41, 90, 54, 0.2)"
                    className="h-full rounded-2xl bg-white border border-[#295A36]/25 p-6 space-y-2.5 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#295A36]/10 text-[#295A36] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#563826]">
                      {eco.title}
                    </h2>
                    <p className="text-sm text-[#5C5248] leading-relaxed">
                      {eco.desc}
                    </p>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. WHY ANAIKATTI & PALM AERIAL SPLIT */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#295A36]">
              <MapPin className="w-4 h-4" />
              <span>Why Anaikatti · Nature &amp; Investment</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#563826] leading-tight">
              Nature&apos;s Masterpiece &amp; Smart Growth Value
            </h2>
            <div className="space-y-3 pt-1">
              {COCO_BLISS_CONTENT.whyAnaikatti.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl bg-white border border-[#D3A84C]/35 p-4 flex items-start gap-3 shadow-sm"
                >
                  <Compass className="w-5 h-5 text-[#295A36] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#241E1A]">
                      {pt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5248] mt-0.5 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <div className="rounded-[1.75rem] overflow-hidden border-2 border-[#D3A84C]/50 shadow-xl">
              <img
                src="/images/coco-bliss/crops/palm-aerial.jpg"
                alt="Coco Bliss Coconut Palm Estate Aerial View"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-[1.75rem] overflow-hidden border border-[#295A36]/25 shadow-lg">
              <img
                src="/images/coco-bliss/crops/isometric-master.jpg"
                alt="Coco Bliss 3D Architectural Masterplan"
                className="w-full h-52 object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. FULL-SIZE ANIMATED PARALLAX ARCHITECTURAL TRIO: CLUBHOUSE · POOL · VILLA */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-[#D3A84C]/40">
        <FullBleedAnimatedBackdrop
          image="/images/site/site-mist-grid.jpg"
          alt="Misty Highland Avenues surrounding Coco Bliss"
          overlayClass="bg-gradient-to-b from-[#295A36]/86 via-[#234C2D]/78 to-[#1D3F26]/90"
        />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10 text-[#FFFCE8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#E6C46D]">
                  Crafted Spaces &amp; Rental Income
                </span>
                <span className="font-script text-3xl text-[#E6C46D]">
                  {activeShowcase.title}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
                Club House, Pool &amp; Courtyard Villas
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 bg-black/25 p-1.5 rounded-full border border-white/20">
              {COCO_BLISS_CONTENT.architecturalShowcases.map((sc, i) => (
                <button
                  key={sc.title}
                  type="button"
                  onClick={() => setSelectedShowcaseIdx(i)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedShowcaseIdx === i
                      ? "bg-[#D3A84C] text-[#241E1A] shadow"
                      : "text-white/85 hover:text-white"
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center rounded-[1.75rem] bg-[#FAF3E3] text-[#241E1A] border-2 border-[#D3A84C]/65 p-5 sm:p-7 shadow-2xl"
            >
              <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={activeShowcase.image}
                  alt={activeShowcase.title}
                  className="w-full h-64 sm:h-[380px] object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-3.5">
                <span className="text-xs uppercase tracking-[0.2em] text-[#295A36] font-bold">
                  {activeShowcase.subtitle}
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-script text-4xl text-[#8B5A2B]">
                    {activeShowcase.title.split(" ")[0]}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
                    {activeShowcase.title}
                  </h3>
                </div>
                <p className="text-sm text-[#5C5248] leading-relaxed">
                  {activeShowcase.desc}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <img
                    src="/images/coco-bliss/crops/villa-veranda.jpg"
                    alt="Coco Bliss Villa Veranda"
                    className="rounded-xl h-24 w-full object-cover border border-[#D3A84C]/40"
                  />
                  <img
                    src="/images/coco-bliss/crops/villa-pergola.jpg"
                    alt="Coco Bliss Brick Pergola Gate"
                    className="rounded-xl h-24 w-full object-cover border border-[#D3A84C]/40"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. REAL SITE DRONE PANORAMAS */}
      <SitePanoramaGallery accent="coco-bliss" />

      {/* 6. 12 NUMBERED AMENITIES & SECURITY */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <OrnamentalRibbonHeader
                title="Numbered Amenities & Lifestyle"
                theme="coco-bliss"
              />
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#563826]">
                Amenities Across Every Mood
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-[#F7F1D5] p-1.5 rounded-full border border-[#D3A84C]/40">
              {COCO_BLISS_CONTENT.amenityGroups.map((grp, idx) => (
                <button
                  key={grp.category}
                  type="button"
                  onClick={() => setSelectedAmenityGroupIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedAmenityGroupIdx === idx
                      ? "bg-[#295A36] text-white shadow"
                      : "text-[#563826] hover:text-[#241E1A]"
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
                    glowColor="rgba(41, 90, 54, 0.18)"
                    className="rounded-2xl bg-white border border-[#D3A84C]/40 p-5 space-y-2.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold text-[#B65234]">
                        {am.num}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#295A36]/10 text-[#295A36] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#563826]">
                      {am.title}
                    </h3>
                    <p className="text-sm text-[#5C5248] leading-relaxed">
                      {am.desc}
                    </p>
                  </SpotlightTiltCard>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <Reveal>
            <div className="rounded-[1.75rem] bg-[#F7F1D5] border border-[#D3A84C]/45 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#295A36]">
                    Manicured Gardens &amp; Outdoor Sports
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#563826] mt-0.5">
                    Turf Court, Children&apos;s Play Park &amp; Avenues
                  </h3>
                </div>
                <Sparkles className="w-6 h-6 text-[#B65234]" />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <img
                  src="/images/coco-bliss/crops/turf-court.jpg"
                  alt="Coco Bliss Aerial Turf Court"
                  className="rounded-2xl h-40 w-full object-cover shadow"
                />
                <img
                  src="/images/coco-bliss/crops/manicured-lawn.jpg"
                  alt="Manicured Gardens and Gazebo"
                  className="rounded-2xl h-40 w-full object-cover shadow"
                />
                <img
                  src="/images/coco-bliss/crops/play-area.jpg"
                  alt="Children Play Zone"
                  className="rounded-2xl h-40 w-full object-cover shadow"
                />
                <img
                  src="/images/coco-bliss/crops/kids-park.jpg"
                  alt="Landscaped Play Park"
                  className="rounded-2xl h-40 w-full object-cover shadow"
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-[1.75rem] bg-[#563826] text-[#FFFCE8] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E6C46D]">
                    Exclusive Privacy &amp; Advanced Security
                  </span>
                  <h3 className="font-display text-3xl font-bold text-white mt-0.5">
                    Smart Biometric &amp; OTP Access Control
                  </h3>
                </div>
                <Palmtree className="w-8 h-8 text-[#E6C46D]" />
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
                      className="rounded-2xl bg-white/10 border border-white/15 p-4.5 space-y-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#D3A84C]/20 text-[#E6C46D] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-display text-lg font-bold text-white">
                        {sec.title}
                      </h4>
                      <p className="text-xs text-white/80 leading-relaxed">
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

      {/* 7. COCO BLISS 151-PLOT EXPLORER & LAYOUT MAP */}
      <PlotExplorer projectId="coco-bliss" />

      {/* 8. BROCHURE DOWNLOAD SHELF */}
      <BrochureDownloadShelf featuredProject="coco-bliss" />

      {/* 9. DIRECT ENQUIRY DESK */}
      <EnquirySection defaultProject="Coco Bliss" />
    </div>
  );
}
