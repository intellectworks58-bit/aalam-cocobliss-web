"use client";

import React from "react";
import Link from "next/link";
import { Download, ArrowUpRight, MapPin, Globe, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";

export function Footer() {
  const { openEnquiry, openBrochure } = useAppModal();

  return (
    <footer className="bg-[#550E0E] text-[#FAF3E3]/90 border-t-2 border-[#C79A3B]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              AALAM &amp; Coco Bliss
            </h2>
            <p className="text-sm text-[#FAF3E3]/80 max-w-md leading-relaxed">
              Where Families Grow Together &amp; Mindful Living Meets Sustainability. Two sister gated communities nestled in the lush Western Ghats foothills of Anaikatti.
            </p>
            <p className="font-tamil text-sm text-[#E6C46D]">
              நீங்கள் வளர்கிறீர்கள், நாங்கள் வளர்கிறோம் - ஆலம் போல் ஒன்றாய் வளர்கிறோம்
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E6C46D]">
              Communities
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Combined Sanctuary Portal
                </Link>
              </li>
              <li>
                <Link href="/aalam" className="hover:text-white transition">
                  AALAM — Resorts &amp; Villas (33 Acres)
                </Link>
              </li>
              <li>
                <Link href="/coco-bliss" className="hover:text-white transition">
                  Coco Bliss — EcoSerenity Villas
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiry({ project: "Both Projects" })}
                  className="text-[#E6C46D] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Book Private Site Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E6C46D]">
              Official Brochures &amp; Credentials
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={PROJECTS.aalam.brochurePdfUrl}
                download={PROJECTS.aalam.brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-[#FAF3E3] text-[#7A1818] hover:bg-white text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Aalam PDF</span>
              </a>
              <a
                href={PROJECTS["coco-bliss"].brochurePdfUrl}
                download={PROJECTS["coco-bliss"].brochureFilename}
                className="px-3.5 py-2 rounded-lg bg-[#295A36] border border-[#D3A84C]/50 hover:bg-[#1E4728] text-white text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Coco Bliss PDF</span>
              </a>
              <button
                type="button"
                onClick={() => openBrochure("aalam", 1)}
                className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer transition"
              >
                Open Viewer
              </button>
            </div>

            <div className="pt-1 space-y-1 text-xs text-white/75">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E6C46D]" />
                <span>Anaikatti · Mannarkkad–Anaikatti Road (Kerala)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#E6C46D]" />
                <span>www.aalamworld.com</span>
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8AD19C]" />
                <span>Coco Bliss RERA: K-RERA/PRJ/PKD/132/2025</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/15 text-[11px] text-white/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            DISCLAIMER: Information and visuals align with official brochures and are illustrative only; subject to statutory approvals.
          </p>
          <span className="shrink-0">Anaikatti Sanctuary Showcase</span>
        </div>
      </div>
    </footer>
  );
}
