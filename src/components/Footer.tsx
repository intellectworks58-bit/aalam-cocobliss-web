"use client";

import React from "react";
import Link from "next/link";
import { Download, ArrowUpRight, MapPin, Globe, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";

export function Footer() {
  const { openEnquiry, openBrochure } = useAppModal();

  return (
    <footer className="relative overflow-hidden bg-[#181310] text-[#FAF6EE]/90 border-t border-[#C79A3B]/35">
      {/* Blurred Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/banners/aalam-terrace-twilight.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center scale-110 blur-md opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1311]/82 via-[#221515]/85 to-[#120F0D]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3.5">
            <div className="space-y-1">
              <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#E6C46D]">
                Anaikatti · Western Ghats
              </span>
              <h2 className="font-sans text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-white">
                AALAM &amp; Coco Bliss
              </h2>
            </div>

            <p className="text-sm text-[#FAF6EE]/75 max-w-md leading-relaxed">
              Where Families Grow Together &amp; Mindful Living Meets Sustainability. Two sister gated communities nestled in the lush Western Ghats foothills of Anaikatti.
            </p>
            <p className="font-tamil text-xs sm:text-sm text-[#E6C46D]/90 leading-relaxed">
              நீங்கள் வளர்கிறீர்கள், நாங்கள் வளர்கிறோம் - ஆலம் போல் ஒன்றாய் வளர்கிறோம்
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E6C46D]">
              Communities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Combined Sanctuary Portal
                </Link>
              </li>
              <li>
                <Link href="/aalam" className="hover:text-white transition-colors">
                  AALAM — Resorts &amp; Villas (33 Acres)
                </Link>
              </li>
              <li>
                <Link href="/coco-bliss" className="hover:text-white transition-colors">
                  Coco Bliss — EcoSerenity Villas
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiry({ project: "Both Projects" })}
                  className="text-[#E6C46D] hover:text-white inline-flex items-center gap-1.5 font-medium cursor-pointer transition-colors"
                >
                  <span>Book Private Site Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E6C46D]">
              Official Brochures &amp; Credentials
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={PROJECTS.aalam.brochurePdfUrl}
                download={PROJECTS.aalam.brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-[#E6C46D]" />
                <span>Aalam PDF</span>
              </a>
              <a
                href={PROJECTS["coco-bliss"].brochurePdfUrl}
                download={PROJECTS["coco-bliss"].brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-[#8AD19C]" />
                <span>Coco Bliss PDF</span>
              </a>
              <button
                type="button"
                onClick={() => openBrochure("aalam", 1)}
                className="px-3.5 py-2 rounded-lg bg-[#C79A3B]/20 hover:bg-[#C79A3B]/35 border border-[#C79A3B]/40 text-[#FAF6EE] text-xs font-medium cursor-pointer transition"
              >
                Open Viewer
              </button>
            </div>

            <div className="pt-1.5 space-y-1.5 text-xs text-[#FAF6EE]/75">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E6C46D] shrink-0" />
                <span>Anaikatti · Mannarkkad–Anaikatti Road (Kerala)</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#E6C46D] shrink-0" />
                <span>www.aalamworld.com</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8AD19C] shrink-0" />
                <span>Coco Bliss RERA: K-RERA/PRJ/PKD/132/2025</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 text-[11px] text-[#FAF6EE]/55 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>
            DISCLAIMER: Information and visuals align with official brochures and are illustrative only; subject to statutory approvals.
          </p>
          <span className="shrink-0 text-[#FAF6EE]/70">Anaikatti Sanctuary Showcase</span>
        </div>
      </div>
    </footer>
  );
}
