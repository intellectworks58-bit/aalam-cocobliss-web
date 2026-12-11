"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectId } from "@/data/projects";
import { useAppModal } from "./AppContext";
import {
  LUXURY_EASE,
  OrnamentalRibbonHeader,
  Reveal,
} from "./MotionPrimitives";

export function BrochureDownloadShelf({
  featuredProject,
}: {
  featuredProject?: ProjectId;
}) {
  const { openBrochure } = useAppModal();
  const projectIds: ProjectId[] = featuredProject
    ? [featuredProject, featuredProject === "aalam" ? "coco-bliss" : "aalam"]
    : ["aalam", "coco-bliss"];

  return (
    <section
      id="brochures"
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F3E8CE] border-t border-[#C79A3B]/35"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <OrnamentalRibbonHeader
              title="Official Brochure Studio & Print PDFs"
              theme={featuredProject === "coco-bliss" ? "coco-bliss" : "aalam"}
            />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241E1A]">
              Preview Every Spread or Save the Complete Print PDF
            </h2>
            <p className="text-sm text-[#5C5248]">
              Flip through all 10 high-resolution brochure spreads directly inside your browser with zoom inspect, or download the full PDF dossiers cleanly.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectIds.map((pid, idx) => {
            const p = PROJECTS[pid];
            const isAalam = pid === "aalam";
            return (
              <Reveal key={pid} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className={`rounded-3xl border-2 overflow-hidden flex flex-col justify-between h-full shadow-xl ${
                    isAalam
                      ? "bg-[#7A1818] text-[#FAF3E3] border-[#C79A3B]/65"
                      : "bg-[#295A36] text-[#FFFCE8] border-[#D3A84C]/65"
                  }`}
                >
                  <div className="relative h-56 sm:h-64 overflow-hidden group">
                    <img
                      src={p.spreads[0].image}
                      alt={`${p.name} Official Brochure Cover Spread`}
                      className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${
                        isAalam
                          ? "from-[#7A1818] via-[#7A1818]/25"
                          : "from-[#295A36] via-[#295A36]/25"
                      } to-transparent`}
                    />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF3E3] text-[#241E1A] shadow">
                        10 Full Spreads · Print PDF
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] bg-black/50 backdrop-blur-md text-white">
                        {isAalam ? "8.5 MB" : "9.8 MB"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBrochure(pid, 1)}
                      className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-[#FAF3E3] hover:bg-white text-xs font-semibold text-[#241E1A] flex items-center gap-1.5 shadow cursor-pointer transition"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Preview Spreads</span>
                    </button>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#E6C46D] font-semibold">
                        <span className="flex items-center gap-1.5 uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{p.location}</span>
                        </span>
                        <span className="font-mono text-white/80">
                          {p.reraOrWebsite}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {p.name} — {p.tagline}
                      </h3>

                      <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                        {isAalam
                          ? "Complete 33-acre wellness showcase, Managed Rental Program details, Signature & Adventure amenities, and 147-plot survey table."
                          : "Full RERA credentials, Eco commitments, Clubhouse & Swimming Pool visuals, 12 categorized amenities, and 151-plot Area Details."}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/15 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => openBrochure(pid, 1)}
                        className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs sm:text-sm font-semibold text-white flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-[#E6C46D]" />
                        <span>Flip Through Brochure</span>
                      </button>

                      <a
                        href={p.brochurePdfUrl}
                        download={p.brochureFilename}
                        className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-[#C79A3B] hover:bg-[#d8ac4b] text-[#241E1A] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
