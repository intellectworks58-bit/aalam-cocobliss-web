"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Download,
  Leaf,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Sun,
  Trees,
} from "lucide-react";
import { PROJECTS, type ProjectId } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { CinemaBannerHero, type CinemaSlide } from "./CinemaBannerHero";
import { SitePanoramaGallery } from "./SitePanoramaGallery";
import {
  AnimatedCounter,
  EditorialMarquee,
  FullBleedAnimatedBackdrop,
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

const PORTAL_SLIDES: CinemaSlide[] = [
  {
    image: "/images/site/site-valley-panorama.jpg",
    alt: "Anaikatti Western Ghats Emerald Drone Panorama",
    captionBadge: "Live Drone Aerial · Anaikatti Hills & Palm Canopy",
  },
  {
    image: "/images/site/site-gate-angle.jpg",
    alt: "Monumental Laterite & Terracotta Entrance Archway",
    captionBadge: "Built Site Gateway · Architectural Stone Arch",
  },
  {
    image: "/images/site/site-mist-grid.jpg",
    alt: "Misty Highland Terraced Villa Plots",
    captionBadge: "Highland Morning Mist · Terraced Villa Avenues",
  },
  {
    image: "/images/site/site-road-aerial.jpg",
    alt: "Mannarkkad-Anaikatti Road Estate Approach",
    captionBadge: "Gated Estate Perimeter · Western Ghats Foothills",
  },
  {
    image: "/images/site/site-villa-dusk.jpg",
    alt: "Villa Architecture Under Dusk Sky",
    captionBadge: "On-Site Craft Residence · Anaikatti Retreat",
  },
  {
    image: "/images/aalam/crops/courtyard-villa.jpg",
    alt: "AALAM Finished Plunge Pool Courtyard Villa Render",
    captionBadge: "AALAM Architectural Vision · Pool Villa",
  },
  {
    image: "/images/coco-bliss/crops/clubhouse.jpg",
    alt: "Coco Bliss Terracotta Clubhouse Pavilion",
    captionBadge: "Coco Bliss Clubhouse · Luxury & Wellness",
  },
];

export function PortalView() {
  const { openBrochure, openEnquiry } = useAppModal();
  const [activeExplorerProject, setActiveExplorerProject] =
    useState<ProjectId>("aalam");

  return (
    <div className="min-h-screen bg-[#FAF3E3] text-[#241E1A] parchment-texture">
      <ScrollProgressBar />

      {/* 1. COMPACT FULL-SIZE ANIMATED PHOTOGRAPH HERO */}
      <CinemaBannerHero
        theme="portal"
        slides={PORTAL_SLIDES}
        eyebrow="Anaikatti · Western Ghats Hidden Crown"
        scriptAccent="Our Roots & Sanctuary"
        headline={
          <>
            Two Sanctuaries.{" "}
            <span className="italic text-[#7A1818]">
              One Rooted Heritage.
            </span>
          </>
        }
        subheadline="Discover AALAM Resorts & Villas across 33 mist-kissed acres alongside our foundational sister estate Coco Bliss — crafted for peaceful hill living, generational heritage, and managed rental yields."
        stats={[
          { value: "33 Ac", label: "Aalam Retreat" },
          { value: "147", label: "Aalam Plots" },
          { value: "151", label: "Coco Bliss Plots" },
        ]}
        rightBadge={
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#FAF3E3]/92 backdrop-blur-md border border-[#C79A3B]/55 text-[11px] font-semibold tracking-wider text-[#241E1A] shadow">
            K-RERA &amp; 33 Acres · Anaikatti
          </span>
        }
        actions={
          <>
            <Link
              href="/aalam"
              className="px-5 py-2.5 rounded-full bg-[#7A1818] hover:bg-[#5E1111] border border-[#C79A3B]/60 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition hover:scale-[1.02]"
            >
              <Trees className="w-4 h-4 text-[#E6C46D]" />
              <span>Explore AALAM</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/coco-bliss"
              className="px-5 py-2.5 rounded-full bg-[#295A36] hover:bg-[#1E4728] border border-[#D3A84C]/60 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition hover:scale-[1.02]"
            >
              <Palmtree className="w-4 h-4 text-[#E6C46D]" />
              <span>Explore Coco Bliss</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => openBrochure("aalam", 1)}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F3E8CE] border border-[#C79A3B]/50 text-[#241E1A] text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-[#7A1818]" />
              <span>Brochures</span>
            </button>
          </>
        }
      />

      {/* ARCHITECTURAL BROCHURE RIBBON MARQUEE */}
      <EditorialMarquee
        items={[
          "AALAM · 33 ACRES WELLNESS RETREAT",
          "COCO BLISS · K-RERA/PRJ/PKD/132/2025",
          "147 & 151 SURVEYED VILLA PLOTS",
          "MANAGED RENTAL PROGRAM · YOU OWN · WE MANAGE · WE SHARE",
          "PLASTIC-FREE WESTERN GHATS SANCTUARY",
        ]}
      />

      {/* 2. EDITORIAL DUAL-COMMUNITY SHOWCASE */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#C79A3B]/35 pb-6">
            <div className="space-y-2.5 max-w-2xl">
              <OrnamentalRibbonHeader title="Explore Both Communities" theme="aalam" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7A1818] leading-tight">
                Two Complementary Ways to Belong
              </h2>
            </div>
            <p className="font-display italic text-xl text-[#5C5248] max-w-md leading-snug">
              Born from the same stewardship — browse brochures, real photography, amenities, and every plot measurement.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AALAM CARD */}
            <Reveal delay={0.05}>
              <SpotlightTiltCard
                glowColor="rgba(199, 154, 59, 0.24)"
                className="h-full rounded-[1.75rem] bg-[#FAF3E3] border-2 border-[#C79A3B]/60 shadow-[0_18px_50px_rgba(122,24,24,0.09)] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src="/images/site/site-gate-front.jpg"
                      alt="AALAM Real Built Gateway and Cottage Horizon"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FAF3E3] via-transparent to-black/20" />
                    <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#7A1818] border border-[#C79A3B]/60 text-white text-xs font-semibold shadow-md">
                      33 Acres · <AnimatedCounter target={147} /> Plots
                    </span>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 -mt-7 relative z-20 space-y-4">
                    <div className="inline-block bg-[#FAF3E3] px-4 py-2 rounded-2xl border border-[#C79A3B]/50 shadow-sm">
                      <img
                        src={PROJECTS.aalam.logoImage}
                        alt="AALAM Crest"
                        className="h-14 w-auto object-contain mix-blend-multiply"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-tamil text-sm font-semibold text-[#7A1818]">
                        நீங்கள் வளர்கிறீர்கள், நாங்கள் வளர்கிறோம் - ஆலம் போல் ஒன்றாய் வளர்கிறோம்
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#241E1A]">
                        AALAM — Resorts &amp; Villas
                      </h3>
                      <p className="text-sm text-[#5C5248] leading-relaxed">
                        &ldquo;Where Families Grow Together.&rdquo; Flagship 33-acre wellness retreat with Managed Rental Program, Infinity Valley Deck, Herbal Deck, and silent e-buggy estates.
                      </p>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-[#241E1A]/85">
                      {PROJECTS.aalam.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#7A1818] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-[#C79A3B]/30 flex flex-wrap gap-2.5 relative z-20">
                  <Link
                    href="/aalam"
                    className="flex-1 min-w-[150px] px-5 py-3 rounded-full bg-[#7A1818] hover:bg-[#5E1111] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <span>Explore AALAM</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={PROJECTS.aalam.brochurePdfUrl}
                    download={PROJECTS.aalam.brochureFilename}
                    className="px-4 py-3 rounded-full border border-[#7A1818]/35 text-[#7A1818] hover:bg-[#7A1818]/8 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openEnquiry({ project: "Aalam" })}
                    className="px-5 py-3 rounded-full bg-[#C79A3B]/25 hover:bg-[#C79A3B]/40 text-[#241E1A] text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </SpotlightTiltCard>
            </Reveal>

            {/* COCO BLISS CARD */}
            <Reveal delay={0.1}>
              <SpotlightTiltCard
                glowColor="rgba(41, 90, 54, 0.2)"
                className="h-full rounded-[1.75rem] bg-[#FFFCE8] border-2 border-[#D3A84C]/60 shadow-[0_18px_50px_rgba(41,90,54,0.09)] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src="/images/coco-bliss/crops/clubhouse.jpg"
                      alt="Coco Bliss Terracotta Clubhouse Pavilion"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FFFCE8] via-transparent to-black/20" />
                    <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#295A36] border border-[#D3A84C]/60 text-white text-xs font-semibold shadow-md">
                      K-RERA/PRJ/PKD/132/2025 · <AnimatedCounter target={151} /> Plots
                    </span>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 -mt-7 relative z-20 space-y-4">
                    <div className="inline-block bg-white px-4 py-2 rounded-2xl border border-[#295A36]/25 shadow-sm">
                      <img
                        src={PROJECTS["coco-bliss"].logoImage}
                        alt="Coco Bliss EcoSerenity Logo"
                        className="h-14 w-auto object-contain"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#295A36]">
                          Our Roots · EcoSerenity Villas
                        </span>
                        <span className="font-script text-2xl text-[#8B5A2B]">
                          Mindful Living
                        </span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#241E1A]">
                        Coco Bliss — Villas &amp; Plots
                      </h3>
                      <p className="text-sm text-[#5C5248] leading-relaxed">
                        Ancestral palm grove sanctuary uniting solar-lit 9m roads, automated farming irrigation, Face/OTP smart gates, Clubhouse, Pool &amp; luxury villas across Blocks A &amp; B.
                      </p>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-[#241E1A]/85">
                      {PROJECTS["coco-bliss"].highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#295A36] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-[#D3A84C]/30 flex flex-wrap gap-2.5 relative z-20">
                  <Link
                    href="/coco-bliss"
                    className="flex-1 min-w-[150px] px-5 py-3 rounded-full bg-[#295A36] hover:bg-[#1E4728] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <span>Explore Coco Bliss</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={PROJECTS["coco-bliss"].brochurePdfUrl}
                    download={PROJECTS["coco-bliss"].brochureFilename}
                    className="px-4 py-3 rounded-full border border-[#295A36]/35 text-[#295A36] hover:bg-[#295A36]/8 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openEnquiry({ project: "Coco Bliss" })}
                    className="px-5 py-3 rounded-full bg-[#295A36]/15 hover:bg-[#295A36]/25 text-[#241E1A] text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </SpotlightTiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. FULL-SIZE ANIMATED PARALLAX PHOTOGRAPH BAND — ZERO DARK EMPTY VOID! */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-[#C79A3B]/40">
        <FullBleedAnimatedBackdrop
          image="/images/site/site-mist-bowl.jpg"
          alt="Full aerial canopy of misty plots enclosed by Anaikatti Western Ghats"
          overlayClass="bg-gradient-to-b from-[#FAF3E3]/82 via-[#FAF3E3]/58 to-[#FAF3E3]/88"
        />

        <div className="max-w-7xl mx-auto relative z-10 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <OrnamentalRibbonHeader
                title="Why Anaikatti · Western Ghats Crown"
                theme="coco-bliss"
              />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241E1A]">
                Nature, Sustainability &amp; Lasting Value
              </h2>
            </div>
            <p className="font-display italic text-lg sm:text-xl text-[#241E1A] bg-[#FAF3E3]/85 backdrop-blur-md px-5 py-3 rounded-2xl border border-[#C79A3B]/45 max-w-md shadow-sm">
              A short scenic drive from Coimbatore along the Kerala border — misty mountain breeze enclosed by verdant peaks.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Compass,
                title: "Western Ghats Crown",
                desc: "Misty mornings, perennial valley greens, forest trails, and cool hill microclimate.",
              },
              {
                icon: Leaf,
                title: "Plastic-Free Sanctuary",
                desc: "Solar lighting, automated tree irrigation, EV charging, and silent e-buggies.",
              },
              {
                icon: Sun,
                title: "Dual Living & Yield",
                desc: "Block dates for family stays while managed rental programs earn passive revenue.",
              },
              {
                icon: ShieldCheck,
                title: "Biometric & App Entry",
                desc: "24/7 CCTV surveillance, solar electric fencing, face access & OTP gate verification.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={staggerItemVariant}>
                  <SpotlightTiltCard className="h-full rounded-2xl bg-[#FAF3E3]/92 backdrop-blur-md border border-[#C79A3B]/55 p-6 space-y-3 shadow-lg">
                    <div className="w-11 h-11 rounded-xl bg-[#7A1818]/10 text-[#7A1818] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#241E1A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5248] leading-relaxed">
                      {item.desc}
                    </p>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. REAL SITE DRONE & ARCHITECTURE GALLERY */}
      <SitePanoramaGallery accent="aalam" />

      {/* 5. UNIFIED INTERACTIVE PLOT EXPLORER */}
      <div className="pt-10 bg-[#FAF3E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#5C5248]">
            <Sparkles className="w-4 h-4 text-[#7A1818]" />
            <span>Switch Surveyed Plot Database:</span>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#C79A3B]/45 shadow-sm self-start">
            {(["aalam", "coco-bliss"] as ProjectId[]).map((pid) => {
              const active = activeExplorerProject === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => setActiveExplorerProject(pid)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? pid === "aalam"
                        ? "bg-[#7A1818] text-white shadow"
                        : "bg-[#295A36] text-white shadow"
                      : "text-[#5C5248] hover:text-[#241E1A]"
                  }`}
                >
                  {pid === "aalam" ? "AALAM (147 Plots)" : "Coco Bliss (151 Plots)"}
                </button>
              );
            })}
          </div>
        </div>

        <PlotExplorer projectId={activeExplorerProject} />
      </div>

      {/* 6. PRO BROCHURE SHOWCASE & DOWNLOAD SHELF */}
      <BrochureDownloadShelf />

      {/* 7. INLINE ENQUIRY DESK */}
      <EnquirySection defaultProject="Both Projects" />
    </div>
  );
}
