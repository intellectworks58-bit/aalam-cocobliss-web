"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Leaf,
  ShieldCheck,
  Sun,
} from "lucide-react";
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
  return (
    <div className="site-page min-h-screen bg-white text-[#141414]">
      <ScrollProgressBar />

      {/* 1. COMPACT FULL-SIZE ANIMATED PHOTOGRAPH HERO */}
      <CinemaBannerHero
        theme="portal"
        minimal
        slides={PORTAL_SLIDES}
        eyebrow=""
        headline={
          <>
            Two Sanctuaries.{" "}
            <span className="text-[#E6C46D]">
              One Rooted Heritage.
            </span>
          </>
        }
        subheadline=""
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

      {/* 3. TWO PROJECT BRAND BANNERS */}
      <section id="projects" className="nav-scroll-target py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F7F8]">
        <div className="max-w-7xl mx-auto space-y-7 sm:space-y-9">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <OrnamentalRibbonHeader title="Two Anaikatti Communities" />
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141414] leading-tight">
                Find the retreat that feels like yours
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#6B7280] max-w-md leading-relaxed">
              AALAM and Coco Bliss share a love of the Western Ghats, with distinct ways to live, unwind, and grow.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Reveal>
              <article className="relative isolate group flex min-h-[390px] sm:min-h-[430px] overflow-hidden rounded-3xl bg-[#173A30] shadow-[0_18px_50px_rgba(17,24,39,0.12)]">
                <img
                  src="/images/banners/aalam-valley-mist.jpg"
                  alt="Aerial valley views across AALAM's Anaikatti retreat"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102C25]/95 via-[#173A30]/62 to-[#173A30]/10" />
                <div className="mt-auto w-full p-6 sm:p-8 lg:p-9 text-white">
                  <span className="inline-flex rounded-full border border-white/30 bg-[#173A30]/55 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5D4A3]">
                    33 Acres · 147 Villa Plots
                  </span>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold leading-tight">
                    AALAM
                    <span className="block text-[#E5D4A3]">Grow together.</span>
                  </h3>
                  <p className="mt-3 max-w-lg text-sm text-white/85 leading-relaxed">
                    A 33-acre wellness retreat with private villas, outdoor experiences, and an optional managed rental program.
                  </p>
                  <Link
                    href="/aalam"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#173A30] transition hover:bg-[#F4EFE2]"
                  >
                    <span>Explore AALAM</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="relative isolate group flex min-h-[390px] sm:min-h-[430px] overflow-hidden rounded-3xl bg-[#633C2D] shadow-[0_18px_50px_rgba(17,24,39,0.12)]">
                <img
                  src="/images/banners/coco-clubhouse-twilight.jpg"
                  alt="Coco Bliss terracotta clubhouse framed by tropical greenery"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#472A21]/95 via-[#633C2D]/62 to-[#633C2D]/10" />
                <div className="mt-auto w-full p-6 sm:p-8 lg:p-9 text-white">
                  <span className="inline-flex rounded-full border border-white/30 bg-[#633C2D]/55 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F0D7C6]">
                    151 RERA Plots · Anaikatti
                  </span>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold leading-tight">
                    Coco Bliss
                    <span className="block text-[#F0D7C6]">Mindful living, redefined.</span>
                  </h3>
                  <p className="mt-3 max-w-lg text-sm text-white/85 leading-relaxed">
                    A palm-lined community with a terracotta clubhouse, swimming pool, and RERA-registered plots.
                  </p>
                  <Link
                    href="/coco-bliss"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#633C2D] transition hover:bg-[#F6ECE5]"
                  >
                    <span>Explore Coco Bliss</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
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
