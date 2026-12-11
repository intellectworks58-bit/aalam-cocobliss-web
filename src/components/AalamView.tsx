"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  Bike,
  BookOpen,
  Building2,
  Car,
  Compass,
  Download,
  Droplets,
  Dumbbell,
  Eye,
  Film,
  Fingerprint,
  Flower2,
  Footprints,
  HeartPulse,
  Home,
  Laptop,
  Leaf,
  Lock,
  Mountain,
  Shield,
  Sparkles,
  Sun,
  Trees,
  Trophy,
  Utensils,
  Waves,
  Wine,
} from "lucide-react";
import { AALAM_CONTENT, PROJECTS } from "@/data/projects";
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
import { BrochureDownloadShelf } from "./BrochureDownloadShelf";
import { EnquirySection } from "./EnquirySection";

const AALAM_SLIDES: CinemaSlide[] = [
  {
    image: "/images/banners/aalam-gateway-hero.jpg",
    alt: "AALAM Laterite & Terracotta Grand Gateway Archway in Anaikatti",
    captionBadge: "Grand Entrance Arch · Anaikatti",
  },
  {
    image: "/images/banners/aalam-valley-mist.jpg",
    alt: "Anaikatti Western Ghats Emerald River Valley and Terraced Sanctuary",
    captionBadge: "Western Ghats Valley · 33-Acre Sanctuary",
  },
  {
    image: "/images/banners/aalam-courtyard-villa.jpg",
    alt: "AALAM Plunge Pool Courtyard Villa Under Sunlit Palms",
    captionBadge: "Managed Rental Program Villa",
  },
  {
    image: "/images/banners/aalam-terrace-twilight.jpg",
    alt: "AALAM Terracotta Pavilion & Courtyard Residences at Dusk",
    captionBadge: "Terracotta Pavilion · Evening Mist",
  },
  {
    image: "/images/banners/aalam-sanctuary-mist-bowl.jpg",
    alt: "Morning Mist Drifting Across Aalam Terraced Highland Plots",
    captionBadge: "Morning Mountain Mist · Highland Plots",
  },
];

const SIGNATURE_ICONS = [
  Home,
  Waves,
  Sun,
  Sparkles,
  HeartPulse,
  Utensils,
  BookOpen,
  Flower2,
  Car,
  BatteryCharging,
];

const RECREATION_ICONS = [
  Trophy,
  Sparkles,
  Trophy,
  Trophy,
  Wine,
  Bike,
  Compass,
  Footprints,
  Film,
  Sparkles,
  Trees,
];

export function AalamView() {
  const { openBrochure, openEnquiry } = useAppModal();
  const [amenityTab, setAmenityTab] = useState<"signature" | "recreation">(
    "signature"
  );

  return (
    <div className="min-h-screen bg-[#FAF3E3] text-[#241E1A] parchment-texture">
      <ScrollProgressBar colorClass="bg-[#7A1818]" />

      {/* 1. COMPACT FULL-SIZE ANIMATED HERO BANNER */}
      <CinemaBannerHero
        theme="aalam"
        slides={AALAM_SLIDES}
        eyebrow="33 Acres · Resorts & Villas · Wellness Retreat"
        scriptAccent="Wellness Retreat"
        headline={
          <>
            Where Families{" "}
            <span className="text-[#E6C46D]">Grow Together.</span>
          </>
        }
        subheadline={
          <div className="space-y-1">
            <p className="font-tamil text-sm sm:text-base text-[#E6C46D] font-medium">
              {AALAM_CONTENT.tamilTagline}
            </p>
            <p className="text-xs sm:text-sm text-white/80">
              &ldquo;{AALAM_CONTENT.tamilTranslation}&rdquo; — Our Roots: Coco Bliss
            </p>
          </div>
        }
        stats={[
          { value: "33 Ac", label: "Verdant Land" },
          { value: "147", label: "Villa Plots" },
          { value: "25+", label: "Experiences" },
        ]}
        rightBadge={
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#7A1818] border border-[#C79A3B]/60 text-[11px] font-semibold tracking-wider text-white shadow">
            www.aalamworld.com
          </span>
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => openEnquiry({ project: "Aalam" })}
              className="px-5 py-2.5 rounded-full bg-[#7A1818] hover:bg-[#5E1111] border border-[#C79A3B]/60 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition hover:scale-[1.02] cursor-pointer"
            >
              <span>Enquire About AALAM</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={PROJECTS.aalam.brochurePdfUrl}
              download={PROJECTS.aalam.brochureFilename}
              className="px-5 py-2.5 rounded-full bg-[#C79A3B] hover:bg-[#d8ac4b] text-[#241E1A] text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition hover:scale-[1.02]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => openBrochure("aalam", 1)}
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
          "AALAM · WORLD WHERE NOBODY GROWS ALONE",
          "YOU OWN · WE MANAGE · WE SHARE",
          "33 ACRES IN ANAIKATTI",
          "147 VILLA PLOTS + 9 RECREATION ZONES",
          "SILENT E-BUGGIES · SOLAR SHIELD · BIOMETRIC ACCESS",
        ]}
        bgClass="bg-[#7A1818] text-[#FAF3E3] border-y border-[#C79A3B]/45"
      />

      {/* 2. THE WESTERN GHATS - HIDDEN CROWN & CREST */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-[#C79A3B]/55 shadow-xl group">
              <img
                src="/images/banners/aalam-valley-mist.jpg"
                alt="Anaikatti Western Ghats River Valley"
                className="w-full h-auto object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#FAF3E3]/92 backdrop-blur-md p-3.5 border border-[#C79A3B]/50 flex items-center justify-between gap-4 shadow">
                <img
                  src={PROJECTS.aalam.logoImage}
                  alt="Aalam Resorts & Villas Crest"
                  className="h-11 w-auto object-contain mix-blend-multiply"
                />
                <div className="text-right text-xs">
                  <span className="font-bold text-[#7A1818] block">
                    33 Verdant Acres
                  </span>
                  <span className="text-[#5C5248]">Our Roots: Coco Bliss</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#7A1818]">
              <Mountain className="w-4 h-4" />
              <span>The Western Ghats – Hidden Crown</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#7A1818] leading-tight">
              Anaikatti Is Not Just a Location,{" "}
              <span className="italic text-[#241E1A]">It Is a Feeling.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#241E1A]/85 leading-relaxed">
              {AALAM_CONTENT.westernGhatsQuote}
            </p>
            <div className="rounded-2xl bg-[#F3E8CE] border border-[#C79A3B]/45 p-4 text-sm text-[#5C5248] italic">
              &ldquo;At Aalam, It&apos;s more than owning a Plot. We Grow Families, We Grow Wealth, We Grow Together.&rdquo;
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FULL-SIZE ANIMATED PARALLAX BAND — WHY WE NAMED AALAM? */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-[#C79A3B]/45">
        <FullBleedAnimatedBackdrop
          image="/images/banners/aalam-sanctuary-mist-bowl.jpg"
          alt="Full aerial canopy and terraced plots of the Western Ghats foothills"
          overlayClass="bg-gradient-to-r from-[#FAF3E3]/92 via-[#FAF3E3]/78 to-[#FAF3E3]/58"
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <OrnamentalRibbonHeader title="Why we named AALAM?" theme="aalam" />
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#7A1818]">
              One Root, Many Branches &amp; Generations
            </h2>
            <div className="space-y-2.5">
              {AALAM_CONTENT.philosophyLines.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="flex items-center gap-3 text-base sm:text-lg font-medium text-[#241E1A]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#7A1818] shrink-0" />
                  <span>{line}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <SpotlightTiltCard className="rounded-[1.75rem] overflow-hidden border-2 border-[#C79A3B]/65 shadow-2xl">
              <img
                src="/images/aalam/crops/banyan-swing.jpg"
                alt="Children swinging beneath Banyan roots by Aalam lake"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </SpotlightTiltCard>
          </Reveal>
        </div>
      </section>

      {/* 4. A LIFESTYLE THAT PAYS YOU BACK — MANAGED RENTAL PROGRAM */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <OrnamentalRibbonHeader
                title="Managed Rental Program"
                theme="aalam"
              />
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#5C5248] border-l border-[#C79A3B]/45 pl-3">
                True Passive Income
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#7A1818]">
              A Lifestyle That Pays You Back
            </h2>
            <p className="text-sm sm:text-base text-[#5C5248] leading-relaxed">
              At Aalam, your villa is more than a second home — it is a smart income-generating asset through an equal partnership model built on trust.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {AALAM_CONTENT.rentalPillars.map((pillar) => (
                <SpotlightTiltCard
                  key={pillar.title}
                  className="rounded-2xl bg-white/95 border border-[#C79A3B]/45 p-4 space-y-1.5 shadow-sm"
                >
                  <h3 className="font-display text-xl font-bold text-[#7A1818]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#5C5248] leading-relaxed">
                    {pillar.desc}
                  </p>
                </SpotlightTiltCard>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F3E8CE] border border-[#C79A3B]/45 p-5 space-y-3">
              <h3 className="font-display text-2xl font-bold text-[#7A1818]">
                Your Dual Benefit
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-[#241E1A] block mb-0.5">
                    For Your Soul
                  </span>
                  <p className="text-[#5C5248] leading-relaxed">
                    {AALAM_CONTENT.dualBenefit.soul}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#241E1A] block mb-0.5">
                    For Your Wealth
                  </span>
                  <p className="text-[#5C5248] leading-relaxed">
                    {AALAM_CONTENT.dualBenefit.wealth}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 space-y-5">
            <div className="rounded-[1.75rem] overflow-hidden border-2 border-[#C79A3B]/50 shadow-xl">
              <img
                src="/images/banners/aalam-courtyard-villa.jpg"
                alt="Aalam Courtyard Plunge Pool Villa"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-[1.75rem] overflow-hidden border border-[#C79A3B]/45 shadow-lg">
              <img
                src="/images/banners/aalam-terrace-twilight.jpg"
                alt="Aalam Arched Terracotta Villas and Club"
                className="w-full h-56 object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. REAL SITE DRONE & ARCHITECTURE GALLERY */}
      <SitePanoramaGallery accent="aalam" />

      {/* 6. SIGNATURE & RECREATIONAL AMENITIES */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF3E3]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <OrnamentalRibbonHeader
                title={
                  amenityTab === "signature"
                    ? "Signature Amenities & Features"
                    : "Recreational & Adventure Facilities"
                }
                theme={amenityTab === "signature" ? "aalam" : "coco-bliss"}
              />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241E1A]">
                Curated Amenities &amp; Outdoor Life
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-full bg-white border border-[#C79A3B]/45 shadow-sm self-start">
              <button
                type="button"
                onClick={() => setAmenityTab("signature")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${amenityTab === "signature"
                    ? "bg-[#7A1818] text-white shadow"
                    : "text-[#5C5248] hover:text-[#241E1A]"
                  }`}
              >
                Signature Amenities (10)
              </button>
              <button
                type="button"
                onClick={() => setAmenityTab("recreation")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${amenityTab === "recreation"
                    ? "bg-[#243C28] text-white shadow"
                    : "text-[#5C5248] hover:text-[#241E1A]"
                  }`}
              >
                Recreational &amp; Sports (11)
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {amenityTab === "signature" ? (
              <motion.div
                key="sig-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
              >
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {AALAM_CONTENT.signatureAmenities.map((item, idx) => {
                    const Icon = SIGNATURE_ICONS[idx % SIGNATURE_ICONS.length];
                    return (
                      <motion.div key={item.title} variants={staggerItemVariant}>
                        <SpotlightTiltCard className="h-full rounded-2xl bg-white border border-[#C79A3B]/40 p-5 space-y-2.5 shadow-sm">
                          <div className="w-10 h-10 rounded-xl bg-[#7A1818]/10 text-[#7A1818] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#241E1A]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#5C5248] leading-relaxed">
                            {item.desc}
                          </p>
                        </SpotlightTiltCard>
                      </motion.div>
                    );
                  })}
                </StaggerGrid>
              </motion.div>
            ) : (
              <motion.div
                key="rec-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
              >
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {AALAM_CONTENT.recreationalFacilities.map((item, idx) => {
                    const Icon =
                      RECREATION_ICONS[idx % RECREATION_ICONS.length];
                    return (
                      <motion.div key={item.title} variants={staggerItemVariant}>
                        <SpotlightTiltCard className="h-full rounded-2xl bg-white border border-[#243C28]/25 p-5 space-y-2.5 shadow-sm">
                          <div className="w-10 h-10 rounded-xl bg-[#243C28]/10 text-[#243C28] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#241E1A]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#5C5248] leading-relaxed">
                            {item.desc}
                          </p>
                        </SpotlightTiltCard>
                      </motion.div>
                    );
                  })}
                </StaggerGrid>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 7. HEALTH, ECO-LIVING & SECURITY / FUNCTIONAL SPACES */}
      <section className="relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#C79A3B]/25 bg-[#EAE4D7] text-[#1E1A17]">
        {/* Natural Mountain Sanctuary Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="/images/banners/aalam-valley-mist.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center scale-105 blur-[3px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/45 via-[#FAF6EE]/20 to-[#FAF6EE]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/70 shadow-2xl bg-white/80 backdrop-blur-md">
                <img
                  src="/images/aalam/crops/wellness-yoga.jpg"
                  alt="Aalam Wellness Spa and Yoga Pavilion"
                  className="w-full h-auto object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/70 shadow-sm">
                <span aria-hidden="true" className="h-px w-5 bg-[#7A1818]" />
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#7A1818]">
                  Health &amp; Wellness
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {AALAM_CONTENT.wellnessFeatures.map((w, i) => {
                  const Icon = i === 0 ? Flower2 : i === 1 ? Sun : Dumbbell;
                  return (
                    <div
                      key={w.title}
                      className="rounded-2xl bg-white/80 backdrop-blur-md border border-white/70 p-4.5 flex items-start gap-4 shadow-lg"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#7A1818]/10 text-[#7A1818] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#1E1A17]">
                          {w.title}
                        </h3>
                        <p className="text-sm text-[#4A423A] mt-0.5 leading-relaxed">
                          {w.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#243C28]/88 backdrop-blur-md border border-white/25 text-[#FAF6EE] p-5 sm:p-6 space-y-3 shadow-lg">
                <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#E6C46D] flex items-center gap-2">
                  <Leaf className="w-4 h-4" />
                  <span>Eco-Friendly Living · Save Nature &amp; Live Nature</span>
                </span>
                <ul className="space-y-1.5 text-sm text-white/90">
                  {AALAM_CONTENT.ecoLivingPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Droplets className="w-4 h-4 text-[#8AD19C] mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/70 p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-6 bg-[#7A1818]" />
                    <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#7A1818]">
                      Security &amp; Privacy
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1E1A17]">
                    Privacy Is a Promise
                  </h3>
                </div>
                <Shield className="w-6 h-6 text-[#7A1818]" />
              </div>

              <img
                src="/images/aalam/crops/security-collage.jpg"
                alt="Aalam Security Gate, CCTV, and Biometric Access"
                className="w-full h-48 object-cover rounded-xl border border-black/10"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {AALAM_CONTENT.securityPromises.map((sec, idx) => {
                  const Icon = idx === 3 ? Fingerprint : Lock;
                  return (
                    <div
                      key={sec.title}
                      className="rounded-xl bg-white/70 p-3.5 space-y-1 border border-[#C79A3B]/25"
                    >
                      <div className="flex items-center gap-2 text-[#7A1818] font-semibold text-sm">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{sec.title}</span>
                      </div>
                      <p className="text-xs text-[#4A423A]">{sec.desc}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/70 p-6 space-y-5 shadow-xl"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#7A1818]" />
                  <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#7A1818]">
                    Functional Spaces
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1E1A17]">
                  Gather, Work &amp; Celebrate
                </h3>
              </div>

              <img
                src="/images/aalam/crops/master-aerial.jpg"
                alt="Aalam 33-acre Villa Master Community"
                className="w-full h-48 object-cover rounded-xl border border-black/10"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {AALAM_CONTENT.functionalSpaces.map((fn, idx) => {
                  const Icon = idx === 2 ? Laptop : Building2;
                  return (
                    <div
                      key={fn.title}
                      className="rounded-xl bg-white/70 p-3.5 space-y-1 border border-[#C79A3B]/25"
                    >
                      <div className="flex items-center gap-2 text-[#1E1A17] font-semibold text-sm">
                        <Icon className="w-4 h-4 text-[#7A1818] shrink-0" />
                        <span>{fn.title}</span>
                      </div>
                      <p className="text-xs text-[#4A423A] leading-relaxed">
                        {fn.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. BROCHURE DOWNLOAD SHELF */}
      <BrochureDownloadShelf featuredProject="aalam" />

      {/* 10. DIRECT ENQUIRY DESK */}
      <EnquirySection defaultProject="Aalam" />
    </div>
  );
}
