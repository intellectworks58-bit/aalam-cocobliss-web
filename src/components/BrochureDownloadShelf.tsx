"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";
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
      className="nav-scroll-target py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F7F8] border-t border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto space-y-7 sm:space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-2 max-w-2xl">
            <OrnamentalRibbonHeader title="Official Project Brochures" />
            <h2 className="font-display text-xl sm:text-3xl font-semibold text-[#141414]">
              Brochures &amp; Downloads
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              Preview the full brochure or save a print-ready PDF.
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
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="rounded-2xl border border-[#E5E7EB] bg-white text-[#141414] overflow-hidden flex flex-col justify-between h-full shadow-[0_12px_36px_rgba(17,24,39,0.06)]"
                >
                  <div className="relative h-48 sm:h-56 overflow-hidden group bg-[#F7F7F8]">
                    <img
                      src={p.spreads[0].image}
                      alt={`${p.name} Official Brochure Cover Spread`}
                      className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/15 to-transparent" />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-[#141414] border border-[#E5E7EB] shadow-sm">
                        10 Full Spreads · Print PDF
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#141414]/80 backdrop-blur-md text-white">
                        {isAalam ? "8.5 MB" : "9.8 MB"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBrochure(pid, 1)}
                      className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-white/95 hover:bg-white border border-[#E5E7EB] text-xs font-semibold text-[#141414] flex items-center gap-1.5 shadow-sm cursor-pointer transition"
                    >
                      <Eye className="w-4 h-4 text-[#4B5563]" />
                      <span>Preview Spreads</span>
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B7280] font-medium">
                        <span className="uppercase tracking-[0.14em]">
                          {p.location}
                        </span>
                        <span className="font-mono text-[#4B5563]">
                          {p.reraOrWebsite}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141414]">
                        {p.name} — {p.tagline}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                        {isAalam
                          ? "Complete 33-acre wellness showcase, Managed Rental Program details, Signature & Adventure amenities, and 147-plot survey overview."
                          : "Full RERA credentials, Eco commitments, Clubhouse & Swimming Pool visuals, 12 categorized amenities, and 151-plot overview."}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => openBrochure(pid, 1)}
                        className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-[#F7F7F8] hover:bg-[#EFEFF1] border border-[#E5E7EB] text-xs sm:text-sm font-semibold text-[#141414] flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-[#4B5563]" />
                        <span>Flip Through Brochure</span>
                      </button>

                      <a
                        href={p.brochurePdfUrl}
                        download={p.brochureFilename}
                        className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-[#141414] hover:bg-[#262626] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition"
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
