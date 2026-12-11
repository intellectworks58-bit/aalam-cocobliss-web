"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Download,
  Leaf,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { CinemaBannerHero, type CinemaSlide } from "./CinemaBannerHero";
import {
  SpotlightShowcaseCarousel,
  type SpotlightCategory,
} from "./SpotlightShowcaseCarousel";
import { SitePanoramaGallery } from "./SitePanoramaGallery";
import { AnaikattiExploreCarousel } from "./AnaikattiExploreCarousel";
import {
  EditorialMarquee,
  FullBleedAnimatedBackdrop,
  OrnamentalRibbonHeader,
  Reveal,
  ScrollProgressBar,
  SpotlightTiltCard,
  StaggerGrid,
  staggerItemVariant,
} from "./MotionPrimitives";
import { BrochureDownloadShelf } from "./BrochureDownloadShelf";
import { EnquirySection } from "./EnquirySection";

const PORTAL_SLIDES: CinemaSlide[] = [
  {
    image: "/images/banners/aalam-gateway-hero.jpg",
    alt: "Monumental Laterite & Terracotta Entrance Archway in Anaikatti",
    captionBadge: "AALAM Grand Gateway · Western Ghats",
  },
  {
    image: "/images/banners/aalam-valley-mist.jpg",
    alt: "Anaikatti Western Ghats Emerald River Valley Panorama",
    captionBadge: "Western Ghats Valley · 33-Acre Sanctuary",
  },
  {
    image: "/images/banners/coco-gate-palms.jpg",
    alt: "Coco Bliss Laterite Stone Archway & Coconut Palm Grove",
    captionBadge: "Coco Bliss Gateway · K-RERA Sanctuary",
  },
  {
    image: "/images/banners/aalam-courtyard-villa.jpg",
    alt: "AALAM Plunge Pool Courtyard Villa Residence",
    captionBadge: "AALAM Courtyard Villa · Managed Rentals",
  },
  {
    image: "/images/banners/coco-clubhouse-twilight.jpg",
    alt: "Coco Bliss Terracotta Clubhouse Pavilion at Twilight",
    captionBadge: "Coco Bliss Clubhouse · Luxury & Wellness",
  },
  {
    image: "/images/banners/coco-pool-sanctuary.jpg",
    alt: "Coco Bliss Timber-Decked Swimming Pool & Tropical Pergola",
    captionBadge: "Resort Swimming Pool & Gardens",
  },
];

const PORTAL_SHOWCASE_CATEGORIES: SpotlightCategory[] = [
  {
    id: "destinations",
    label: "Destinations",
    items: [
      {
        image: "/images/banners/aalam-valley-mist.jpg",
        alt: "Anaikatti Emerald River Valley",
        label: "33 verdant acres encircled by Western Ghats hills",
      },
      {
        image: "/images/banners/aalam-gateway-hero.jpg",
        alt: "AALAM Stone & Terracotta Archway",
        label: "Monumental laterite gateway in Anaikatti",
      },
      {
        image: "/images/banners/aalam-sanctuary-mist-bowl.jpg",
        alt: "Misty Mountain Terraced Plots",
        label: "Morning mist drifting across terraced avenues",
      },
    ],
  },
  {
    id: "residences",
    label: "Residences",
    items: [
      {
        image: "/images/banners/aalam-courtyard-villa.jpg",
        alt: "AALAM Plunge Pool Courtyard Villa",
        label: "Private courtyard plunge pool villa residences",
      },
      {
        image: "/images/banners/coco-luxury-villa.jpg",
        alt: "Coco Bliss Courtyard Luxury Villa",
        label: "Two-story EcoSerenity terracotta villas",
      },
      {
        image: "/images/banners/aalam-terrace-twilight.jpg",
        alt: "AALAM Terracotta Pavilion at Dusk",
        label: "Arched laterite pavilions with managed rentals",
      },
    ],
  },
  {
    id: "lifestyle",
    label: "Family-First",
    items: [
      {
        image: "/images/banners/coco-clubhouse-twilight.jpg",
        alt: "Coco Bliss Clubhouse Sanctuary",
        label: "Terracotta clubhouse for spa & social calm",
      },
      {
        image: "/images/banners/coco-pool-sanctuary.jpg",
        alt: "Teak-Decked Swimming Pool",
        label: "Resort pool deck surrounded by coconut palms",
      },
      {
        image: "/images/banners/coco-gate-palms.jpg",
        alt: "Coco Bliss Palm Avenue Entrance",
        label: "RERA-registered gated family community",
      },
    ],
  },
];

export function PortalView() {
  const { openBrochure, openEnquiry } = useAppModal();

  return (
    <div className="site-page min-h-screen bg-white text-[#141414]">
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
            <span className="text-[#E6C46D]">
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
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E5E7EB] text-[11px] font-semibold tracking-wider text-[#141414] shadow-sm">
            K-RERA &amp; 33 Acres · Anaikatti
          </span>
        }
        actions={
          <>
            <Link
              href="/aalam"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-[#F7F7F8] text-[#141414] text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm transition hover:scale-[1.02]"
            >
              <span>Explore AALAM</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/coco-bliss"
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition hover:scale-[1.02]"
            >
              <span>Explore Coco Bliss</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => openBrochure("aalam", 1)}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#E6C46D]" />
              <span>Brochures</span>
            </button>
          </>
        }
      />

      {/* CLEAN ARCHITECTURAL KEY-FACTS BAR */}
      <EditorialMarquee
        items={[
          "AALAM · 33 ACRES WELLNESS RETREAT",
          "COCO BLISS · K-RERA/PRJ/PKD/132/2025",
          "147 & 151 SURVEYED VILLA PLOTS",
          "MANAGED RENTAL PROGRAM",
          "PLASTIC-FREE WESTERN GHATS SANCTUARY",
        ]}
      />

      {/* 2. SIGNATURE 3-CARD CENTERED SPOTLIGHT CAROUSEL */}
      <SpotlightShowcaseCarousel
        title="Welcome to a new era of hill-sanctuary living"
        subtitle="Step into Anaikatti's lush Western Ghats foothills, where nature, architectural craft, and multi-generational family living come together across two sister estates."
        categories={PORTAL_SHOWCASE_CATEGORIES}
      />

      {/* 3. EDITORIAL BENTO COMMUNITY SHOWCASE (1 + 2 CAMPAIGN CARDS) */}
      <section id="projects" className="nav-scroll-target py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-6">
            <div className="space-y-2.5 max-w-2xl">
              <OrnamentalRibbonHeader title="Explore Both Communities" />
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414] leading-tight">
                Two Complementary Ways to Belong
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#6B7280] max-w-md leading-relaxed">
              Born from the same stewardship — explore AALAM and Coco Bliss side by side.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* TOP FEATURED WIDE CARD — AALAM */}
            <Reveal className="lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[340px] border border-[#E5E7EB] shadow-[0_18px_50px_rgba(17,24,39,0.1)] group flex items-center">
                <img
                  src="/images/banners/aalam-gateway-hero.jpg"
                  alt="AALAM Resorts & Villas 33-Acre Sanctuary Gateway"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/52 to-black/15" />

                <div className="relative z-10 p-7 sm:p-10 lg:p-12 max-w-xl space-y-4 text-white">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] font-semibold text-white/85">
                    <span>AALAM Resorts &amp; Villas</span>
                    <span className="h-3 w-px bg-white/35" aria-hidden="true" />
                    <span className="text-[#E6C46D]">33 Acres · 147 Plots</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold uppercase leading-[1.12] tracking-tight">
                    Beyond the Ordinary.{" "}
                    <span className="text-[#E6C46D]">
                      Where Families Grow Together.
                    </span>
                  </h3>

                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                    Flagship 33-acre wellness retreat in Anaikatti with Managed Rental Program, Infinity Valley Deck, and silent e-buggy avenues.
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <Link
                      href="/aalam"
                      className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#F7F7F8] text-[#141414] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition"
                    >
                      <span>Explore AALAM</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={PROJECTS.aalam.brochurePdfUrl}
                      download={PROJECTS.aalam.brochureFilename}
                      className="px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Brochure PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* BOTTOM LEFT CARD — COCO BLISS */}
            <Reveal delay={0.05}>
              <div className="relative rounded-2xl overflow-hidden min-h-[290px] sm:min-h-[320px] border border-[#E5E7EB] shadow-[0_14px_40px_rgba(17,24,39,0.08)] group flex items-end">
                <img
                  src="/images/banners/coco-clubhouse-twilight.jpg"
                  alt="Coco Bliss EcoSerenity Terracotta Clubhouse"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />

                <div className="relative z-10 p-6 sm:p-8 max-w-md space-y-3.5 text-white w-full">
                  <div className="flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.16em] font-semibold text-white/80">
                    <span>Coco Bliss</span>
                    <span className="h-3 w-px bg-white/35" aria-hidden="true" />
                    <span className="text-[#E6C46D]">151 RERA Plots</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase leading-snug">
                    Mindful Living,{" "}
                    <span className="text-[#E6C46D]">Redefined.</span>
                  </h3>

                  <p className="text-xs text-white/80 leading-relaxed">
                    Palm-grove sanctuary with Clubhouse, Pool, solar-lit 9m roads &amp; Face/OTP smart security.
                  </p>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Link
                        href="/coco-bliss"
                        className="px-4 py-2 rounded-lg bg-white hover:bg-[#F7F7F8] text-[#141414] text-xs font-semibold inline-flex items-center gap-1.5 transition"
                      >
                        <span>Explore Coco Bliss</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={PROJECTS["coco-bliss"].brochurePdfUrl}
                        download={PROJECTS["coco-bliss"].brochureFilename}
                        className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-medium inline-flex items-center gap-1 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-white/70 font-mono">
                      K-RERA/PRJ/PKD/132/2025
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* BOTTOM RIGHT CARD — MANAGED RENTAL & SITE VISIT */}
            <Reveal delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden min-h-[290px] sm:min-h-[320px] border border-[#E5E7EB] shadow-[0_14px_40px_rgba(17,24,39,0.08)] group flex items-end">
                <img
                  src="/images/banners/aalam-courtyard-villa.jpg"
                  alt="AALAM Courtyard Plunge Pool Villa"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />

                <div className="relative z-10 p-6 sm:p-8 max-w-md space-y-3.5 text-white w-full">
                  <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.16em] font-semibold text-white/80">
                    <span>Managed Rental Program</span>
                    <span className="h-3 w-px bg-white/35" aria-hidden="true" />
                    <span className="text-[#E6C46D]">Anaikatti</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase leading-snug">
                    You Own. We Manage.{" "}
                    <span className="text-[#E6C46D]">We Share.</span>
                  </h3>

                  <p className="text-xs text-white/80 leading-relaxed">
                    Stay with your family anytime, and earn passive resort rental income when you are away.
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openEnquiry({ project: "Both Projects" })}
                      className="px-4 py-2 rounded-lg bg-white hover:bg-[#F7F7F8] text-[#141414] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <span>Book Private Visit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openBrochure("aalam", 1)}
                      className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-medium cursor-pointer transition"
                    >
                      Preview Dossiers
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. WHY ANAIKATTI — CLEAN WHITE & LIGHT-GRAY PARALLAX BAND */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-[#E5E7EB]">
        <FullBleedAnimatedBackdrop
          image="/images/banners/aalam-sanctuary-mist-bowl.jpg"
          alt="Full aerial canopy of misty plots enclosed by Anaikatti Western Ghats"
          overlayClass="bg-gradient-to-b from-white/90 via-white/75 to-white/92"
        />

        <div className="max-w-7xl mx-auto relative z-10 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <OrnamentalRibbonHeader title="Why Anaikatti · Western Ghats Crown" />
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414]">
                Nature, Sustainability &amp; Lasting Value
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] bg-white/90 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-[#E5E7EB] max-w-md shadow-sm leading-relaxed">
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
                  <SpotlightTiltCard className="h-full rounded-2xl bg-white/92 backdrop-blur-md border border-[#E5E7EB] p-6 space-y-3 shadow-sm">
                    <div className="w-11 h-11 rounded-xl bg-[#F7F7F8] border border-[#E5E7EB] text-[#141414] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141414]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                      {item.desc}
                    </p>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. REAL SITE DRONE & ARCHITECTURE GALLERY */}
      <SitePanoramaGallery accent="aalam" />

      {/* 6. EXPLORE AROUND ANAIKATTI */}
      <AnaikattiExploreCarousel />

      {/* 7. PRO BROCHURE SHOWCASE & DOWNLOAD SHELF */}
      <BrochureDownloadShelf />

      {/* 7. INLINE ENQUIRY DESK */}
      <EnquirySection defaultProject="Both Projects" />
    </div>
  );
}
