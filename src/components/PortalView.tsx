"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
    id: "western-ghats",
    label: "Western Ghats",
    items: [
      {
        image: "/images/banners/aalam-valley-mist.jpg",
        alt: "Anaikatti Emerald River Valley",
        title: "Anaikatti Valley",
        label: "A green valley framed by the Western Ghats",
      },
      {
        image: "/images/banners/aalam-gateway-hero.jpg",
        alt: "AALAM Stone & Terracotta Archway",
        title: "The Anaikatti Gateway",
        label: "Laterite and terracotta architecture",
      },
      {
        image: "/images/banners/aalam-sanctuary-mist-bowl.jpg",
        alt: "Misty Mountain Terraced Plots",
        title: "Misty Hillside",
        label: "Morning mist across the sanctuary landscape",
      },
    ],
  },
  {
    id: "aalam",
    label: "AALAM Retreat",
    items: [
      {
        image: "/images/banners/aalam-gateway-hero.jpg",
        alt: "AALAM Laterite and Terracotta Gateway",
        title: "AALAM Grand Gateway",
        label: "Welcome to the 33-acre retreat",
      },
      {
        image: "/images/banners/aalam-valley-mist.jpg",
        alt: "AALAM valley and Western Ghats landscape",
        title: "A Valley Sanctuary",
        label: "Nature-led living in Anaikatti",
      },
      {
        image: "/images/banners/aalam-terrace-twilight.jpg",
        alt: "AALAM Terracotta Pavilion at Dusk",
        title: "Terracotta Pavilion",
        label: "A quiet retreat framed by evening hills",
      },
    ],
  },
  {
    id: "coco-bliss",
    label: "Coco Bliss",
    items: [
      {
        image: "/images/banners/coco-gate-palms.jpg",
        alt: "Coco Bliss Palm-Lined Entrance",
        title: "Palm Avenue",
        label: "The entrance to Coco Bliss EcoSerenity",
      },
      {
        image: "/images/banners/coco-clubhouse-twilight.jpg",
        alt: "Coco Bliss Terracotta Clubhouse at Twilight",
        title: "The Clubhouse",
        label: "A gathering place for wellness and leisure",
      },
      {
        image: "/images/banners/coco-pool-sanctuary.jpg",
        alt: "Coco Bliss Teak-Decked Swimming Pool",
        title: "Poolside Calm",
        label: "A pool deck among tropical palms",
      },
    ],
  },
  {
    id: "villas",
    label: "Villas",
    items: [
      {
        image: "/images/banners/aalam-courtyard-villa.jpg",
        alt: "AALAM Plunge Pool Courtyard Villa",
        title: "AALAM Courtyard Villa",
        label: "Private villa living with a courtyard pool",
      },
      {
        image: "/images/banners/coco-luxury-villa.jpg",
        alt: "Coco Bliss EcoSerenity Courtyard Villa",
        title: "Coco Bliss Villa",
        label: "A two-storey home among tropical greens",
      },
      {
        image: "/images/coco-bliss/crops/villa-pergola.jpg",
        alt: "Coco Bliss shaded villa pergola",
        title: "A Shaded Veranda",
        label: "An outdoor living space beneath the palms",
      },
    ],
  },
  {
    id: "wellness",
    label: "Wellness",
    items: [
      {
        image: "/images/aalam/crops/wellness-yoga.jpg",
        alt: "AALAM wellness and yoga space",
        title: "Wellness at AALAM",
        label: "Spaces for movement and mindful rest",
      },
      {
        image: "/images/banners/coco-pool-sanctuary.jpg",
        alt: "Coco Bliss swimming pool surrounded by palms",
        title: "Poolside Reset",
        label: "Slow afternoons beside the water",
      },
      {
        image: "/images/aalam/crops/banyan-swing.jpg",
        alt: "Banyan swing beneath the trees at AALAM",
        title: "Under the Banyan",
        label: "A quiet place to pause in the shade",
      },
    ],
  },
  {
    id: "family-living",
    label: "Family Living",
    items: [
      {
        image: "/images/banners/coco-clubhouse-twilight.jpg",
        alt: "Coco Bliss clubhouse surrounded by greenery",
        title: "Time Together",
        label: "Clubhouse spaces for family gatherings",
      },
      {
        image: "/images/coco-bliss/crops/kids-park.jpg",
        alt: "Coco Bliss landscaped children’s play park",
        title: "Room to Play",
        label: "A landscaped play area for younger residents",
      },
      {
        image: "/images/banners/aalam-courtyard-villa.jpg",
        alt: "AALAM family courtyard villa",
        title: "A Family Retreat",
        label: "Private villa stays in the Anaikatti hills",
      },
    ],
  },
  {
    id: "outdoor-life",
    label: "Outdoor Life",
    items: [
      {
        image: "/images/coco-bliss/crops/turf-court.jpg",
        alt: "Coco Bliss outdoor turf court",
        title: "Turf Court",
        label: "Space for sports and friendly matches",
      },
      {
        image: "/images/coco-bliss/crops/manicured-lawn.jpg",
        alt: "Coco Bliss manicured lawn and garden",
        title: "Garden Avenues",
        label: "Landscaped greens throughout the community",
      },
      {
        image: "/images/banners/aalam-valley-mist.jpg",
        alt: "Green hills surrounding the AALAM retreat",
        title: "Into the Hills",
        label: "A Western Ghats setting for outdoor days",
      },
    ],
  },
];

const PORTAL_EXPERIENCES = [
  {
    eyebrow: "AALAM · 33-ACRE RETREAT",
    title: "Wellness, rooted in nature.",
    description:
      "A gated Western Ghats sanctuary shaped around family time, wellness, and open-air living.",
    benefits: [
      "147 villa plots across 33 acres",
      "Nine dedicated recreation zones",
      "Wellness, nature, and adventure spaces",
    ],
    href: "/aalam",
    action: "Explore AALAM",
    theme: "ebony",
  },
  {
    eyebrow: "COCO BLISS · ECO-SERENITY",
    title: "Mindful living, redefined.",
    description:
      "A RERA-registered community pairing considered landscape design with everyday resort-style amenities.",
    benefits: [
      "151 plots across Blocks A and B",
      "Plastic-free zone and solar street lights",
      "Clubhouse, swimming pool, and outdoor recreation",
    ],
    href: "/coco-bliss",
    action: "Explore Coco Bliss",
    theme: "ivory",
  },
  {
    eyebrow: "AALAM · MANAGED RENTAL",
    title: "Stay when you like. Share when away.",
    description:
      "A villa ownership model that brings family stays together with managed hospitality and guest bookings.",
    benefits: [
      "You own your retreat villa",
      "AALAM manages upkeep and guest stays",
      "Rental income shared through an equal partnership",
    ],
    href: "/aalam",
    action: "Discover Managed Rental",
    theme: "jade",
  },
] as const;

const PORTAL_EXPERIENCE_THEMES = {
  ebony: {
    card: "bg-[#111312] text-white",
    eyebrow: "text-white/65",
    body: "text-white/75",
    divider: "border-white/20",
    bullet: "bg-[#D9C68D]",
    button: "bg-white text-[#141414] hover:bg-[#F0ECE1]",
    ornament: "text-white/20",
  },
  ivory: {
    card: "bg-[#EAE8DC] text-[#171815]",
    eyebrow: "text-[#67685F]",
    body: "text-[#57594F]",
    divider: "border-[#171815]/15",
    bullet: "bg-[#8A7955]",
    button: "bg-[#171815] text-white hover:bg-[#30322D]",
    ornament: "text-[#7B765F]/20",
  },
  jade: {
    card: "bg-[#1E6664] text-white",
    eyebrow: "text-white/70",
    body: "text-white/80",
    divider: "border-white/25",
    bullet: "bg-[#D5C58D]",
    button: "bg-white text-[#174E4C] hover:bg-[#E8F1EE]",
    ornament: "text-white/25",
  },
} as const;

export function PortalView() {
  const prefersReducedMotion = useReducedMotion();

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
        title="Two communities. One remarkable setting."
        subtitle="Explore the Western Ghats landscape, AALAM's wellness retreat, and Coco Bliss's eco-conscious villa community."
        categories={PORTAL_SHOWCASE_CATEGORIES}
      />

      {/* 3. TWO PROJECT BRAND BANNERS */}
      <section id="projects" className="nav-scroll-target py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F7F8]">
        <div className="max-w-7xl mx-auto space-y-7 sm:space-y-9">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <OrnamentalRibbonHeader title="Two Anaikatti Communities" />
              <h2 className="font-display text-[22px] font-semibold text-[#141414] leading-tight">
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
                  <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight">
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
                  <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight">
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
              <h2 className="font-display text-[22px] font-semibold text-[#141414]">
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

      {/* 5. PROJECT & OWNERSHIP BENEFITS */}
      <section className="overflow-hidden border-y border-[#E5E7EB] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-9 sm:space-y-11">
          <Reveal className="mx-auto max-w-2xl space-y-2.5 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              AALAM &amp; Coco Bliss · Anaikatti
            </span>
            <h2 className="font-display text-[22px] font-semibold leading-tight text-[#141414]">
              Your path to a more considered life in the hills
            </h2>
            <p className="text-xs leading-relaxed text-[#6B7280] sm:text-sm">
              Explore two distinct communities and a managed rental model, each grounded in the Anaikatti landscape.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
            {PORTAL_EXPERIENCES.map((experience, index) => {
              const theme = PORTAL_EXPERIENCE_THEMES[experience.theme];

              return (
                <motion.article
                  key={experience.eyebrow}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.62, delay: index * 0.1, ease: LUXURY_EASE }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className={`group relative isolate flex min-h-[400px] flex-col overflow-hidden rounded-[1.6rem] p-6 shadow-[0_18px_48px_rgba(17,24,39,0.12)] sm:min-h-[430px] sm:p-8 ${theme.card}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 380 180"
                    fill="none"
                    className={`pointer-events-none absolute -right-5 -top-3 h-40 w-72 ${theme.ornament}`}
                  >
                    <path d="M0 156C124 156 195 143 292 0" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M0 156C131 156 205 143 306 0" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M0 156C138 156 216 143 320 0" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M0 156C145 156 226 143 334 0" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M0 156C152 156 237 143 348 0" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M0 156C159 156 247 143 362 0" stroke="currentColor" strokeWidth="1.3" />
                  </svg>

                  <div className="relative z-10 flex h-full flex-1 flex-col">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${theme.eyebrow}`}>
                      {experience.eyebrow}
                    </span>
                    <h3 className="mt-5 max-w-[18rem] font-display text-[22px] font-semibold leading-tight">
                      {experience.title}
                    </h3>
                    <p className={`mt-3 max-w-sm text-sm leading-relaxed ${theme.body}`}>
                      {experience.description}
                    </p>

                    <div className={`my-5 border-t ${theme.divider}`} />
                    <p className="text-xs font-semibold">What makes it distinct</p>
                    <ul className="mt-3 space-y-2.5">
                      {experience.benefits.map((benefit) => (
                        <li key={benefit} className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px] ${theme.body}`}>
                          <span aria-hidden="true" className={`mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full ${theme.bullet}`} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={experience.href}
                      className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition duration-300 group-hover:gap-3 ${theme.button}`}
                    >
                      {experience.action}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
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
