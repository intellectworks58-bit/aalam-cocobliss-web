"use client";

import React from "react";
import Link from "next/link";
import { Download, ArrowUpRight, MapPin, Globe, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";

export function Footer() {
  const { openEnquiry, openBrochure } = useAppModal();

  return (
    <footer className="relative overflow-hidden bg-[#F3F4F6] text-[#374151] border-t border-[#D1D5DB]">
      {/* Soft landscape texture under a light gray veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/banners/aalam-valley-mist.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center scale-105 blur-[1px] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F3F4F6]/78 via-[#F3F4F6]/87 to-[#E9ECEF]/94" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3.5">
            <div className="inline-flex rounded-xl bg-white/90 p-2 border border-[#D1D5DB] shadow-sm">
              <img
                src={PROJECTS.aalam.logoImage}
                alt="AALAM Resorts & Villas"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#6B7280]">
                Anaikatti · Western Ghats
              </span>
              <h2 className="font-display text-[22px] font-semibold text-[#141414]">
                AALAM &amp; Coco Bliss
              </h2>
            </div>

            <p className="text-sm text-[#4B5563] max-w-md leading-relaxed">
              Where Families Grow Together &amp; Mindful Living Meets Sustainability. Two sister gated communities nestled in the lush Western Ghats foothills of Anaikatti.
            </p>
            <p className="font-tamil text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              நீங்கள் வளர்கிறீர்கள், நாங்கள் வளர்கிறோம் - ஆலம் போல் ஒன்றாய் வளர்கிறோம்
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] leading-snug uppercase tracking-[0.18em] font-semibold text-[#6B7280]">
              Communities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <Link href="/" className="hover:text-[#141414] transition-colors">
                  Combined Sanctuary Portal
                </Link>
              </li>
              <li>
                <Link href="/aalam" className="hover:text-[#141414] transition-colors">
                  AALAM — Resorts &amp; Villas (33 Acres)
                </Link>
              </li>
              <li>
                <Link href="/coco-bliss" className="hover:text-[#141414] transition-colors">
                  Coco Bliss — EcoSerenity Villas
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiry({ project: "Both Projects" })}
                  className="text-[#141414] hover:text-[#6B7280] inline-flex items-center gap-1.5 font-medium cursor-pointer transition-colors"
                >
                  <span>Book Private Site Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-[11px] leading-snug uppercase tracking-[0.18em] font-semibold text-[#6B7280]">
              Official Brochures &amp; Credentials
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={PROJECTS.aalam.brochurePdfUrl}
                download={PROJECTS.aalam.brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-white/80 hover:bg-white border border-[#D1D5DB] text-[#374151] text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>Aalam PDF</span>
              </a>
              <a
                href={PROJECTS["coco-bliss"].brochurePdfUrl}
                download={PROJECTS["coco-bliss"].brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-white/80 hover:bg-white border border-[#D1D5DB] text-[#374151] text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>Coco Bliss PDF</span>
              </a>
              <button
                type="button"
                onClick={() => openBrochure("aalam", 1)}
                className="px-3.5 py-2 rounded-lg bg-white/80 hover:bg-white border border-[#D1D5DB] text-[#141414] text-xs font-semibold cursor-pointer transition"
              >
                Open Viewer
              </button>
            </div>

            <div className="pt-1.5 space-y-1.5 text-xs text-[#4B5563]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span>Anaikatti · Mannarkkad–Anaikatti Road (Kerala)</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span>www.aalamworld.com</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span>Coco Bliss RERA: K-RERA/PRJ/PKD/132/2025</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#D1D5DB] text-[11px] text-[#6B7280] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>
            DISCLAIMER: Information and visuals align with official brochures and are illustrative only; subject to statutory approvals.
          </p>
          <span className="shrink-0 text-[#4B5563]">Anaikatti Sanctuary Showcase</span>
        </div>
      </div>
    </footer>
  );
}
