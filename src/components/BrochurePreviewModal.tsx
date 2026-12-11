"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  X,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { PROJECTS, type ProjectId } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { LUXURY_EASE } from "./MotionPrimitives";

export function BrochurePreviewModal() {
  const { brochureModal } = useAppModal();
  const { isOpen, projectId, initialPage } = brochureModal;

  return (
    <AnimatePresence>
      {isOpen && (
        <BrochureDialogContent
          key={`${projectId}-${initialPage}`}
          projectId={projectId}
          initialPage={initialPage}
        />
      )}
    </AnimatePresence>
  );
}

function BrochureDialogContent({
  projectId,
  initialPage,
}: {
  projectId: ProjectId;
  initialPage: number;
}) {
  const { closeBrochure, openBrochure, openEnquiry } = useAppModal();
  const [currentPage, setCurrentPage] = useState(initialPage || 1);
  const [zoomed, setZoomed] = useState(false);

  const project = PROJECTS[projectId];
  const totalPages = project.spreads.length;
  const activeSpread =
    project.spreads.find((s) => s.page === currentPage) ?? project.spreads[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBrochure();
      if (e.key === "ArrowRight") {
        setZoomed(false);
        setCurrentPage((p) => (p < totalPages ? p + 1 : 1));
      }
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        setCurrentPage((p) => (p > 1 ? p - 1 : totalPages));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [totalPages, closeBrochure]);

  const handleProjectSwitch = (nextId: ProjectId) => {
    openBrochure(nextId, 1);
  };

  return (
    <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#141210]/95 backdrop-blur-xl text-[#FAF3E3]"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Brochure Studio"
        >
          {/* Top Toolbar */}
          <div className="border-b border-white/10 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-black/30">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C79A3B] font-semibold">
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Official Brochure Studio</span>
              </div>

              {/* Project Switcher Tabs */}
              <div className="flex items-center bg-white/10 p-1 rounded-full border border-white/10">
                {(["aalam", "coco-bliss"] as ProjectId[]).map((id) => {
                  const selected = projectId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleProjectSwitch(id)}
                      className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        selected
                          ? id === "aalam"
                            ? "bg-[#7A1818] text-white shadow"
                            : "bg-[#295A36] text-white shadow"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      {PROJECTS[id].name} (10 Spreads)
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="px-3 py-1.5 rounded-full border border-white/20 text-xs font-medium hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Fit View</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Zoom 1.8x</span>
                  </>
                )}
              </button>

              <a
                href={project.brochurePdfUrl}
                download={project.brochureFilename}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5 shadow-lg transition-transform hover:scale-[1.02] ${
                  projectId === "aalam"
                    ? "bg-[#7A1818] hover:bg-[#5F1010]"
                    : "bg-[#295A36] hover:bg-[#1E4728]"
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  closeBrochure();
                  openEnquiry({
                    project: projectId === "aalam" ? "Aalam" : "Coco Bliss",
                  });
                }}
                className="hidden md:flex px-4 py-1.5 rounded-full bg-[#C79A3B] text-[#1E1C1A] text-xs sm:text-sm font-semibold items-center gap-1 hover:bg-[#d8ac4b] cursor-pointer"
              >
                <span>Enquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={closeBrochure}
                aria-label="Close Brochure Modal"
                className="p-2 rounded-full border border-white/15 hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Spread Canvas Stage */}
          <div className="flex-1 relative overflow-auto flex items-center justify-center p-4 sm:p-8 select-none">
            {/* Prev Button */}
            <button
              type="button"
              aria-label="Previous Spread"
              onClick={() => {
                setZoomed(false);
                setCurrentPage((p) => (p > 1 ? p - 1 : totalPages));
              }}
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md transition hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${projectId}-${activeSpread.page}`}
                initial={{ opacity: 0, scale: 0.985, y: 10 }}
                animate={{ opacity: 1, scale: zoomed ? 1.75 : 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.985, y: -10 }}
                transition={{ duration: 0.32, ease: LUXURY_EASE }}
                onClick={() => setZoomed((z) => !z)}
                className={`relative rounded-xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.65)] border border-white/15 origin-center ${
                  zoomed ? "cursor-zoom-out my-28 mx-16" : "cursor-zoom-in max-w-6xl w-full"
                }`}
              >
                <img
                  src={activeSpread.image}
                  alt={`${project.name} Brochure Spread ${activeSpread.page}: ${activeSpread.title}`}
                  className="w-full h-auto block bg-[#FAF3E3]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            <button
              type="button"
              aria-label="Next Spread"
              onClick={() => {
                setZoomed(false);
                setCurrentPage((p) => (p < totalPages ? p + 1 : 1));
              }}
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md transition hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Caption + Thumbnail Strip */}
          <div className="border-t border-white/10 bg-black/45 px-4 sm:px-6 py-3 space-y-2.5">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <div>
                <span className="text-[#C79A3B] font-semibold mr-2">
                  Spread {String(activeSpread.page).padStart(2, "0")} / {totalPages}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-white">
                  {activeSpread.title}
                </span>
                <span className="hidden sm:inline text-white/60 ml-2">
                  — {activeSpread.subtitle}
                </span>
              </div>
              <span className="text-white/55 text-xs">
                Click spread to toggle zoom · Use ← → keys
              </span>
            </div>

            <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto pb-1">
              {project.spreads.map((sp) => {
                const active = sp.page === currentPage;
                return (
                  <button
                    key={sp.page}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setCurrentPage(sp.page);
                    }}
                    className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all relative cursor-pointer ${
                      active
                        ? projectId === "aalam"
                          ? "border-[#C79A3B] scale-105 shadow-lg"
                          : "border-[#50a165] scale-105 shadow-lg"
                        : "border-white/15 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={sp.image}
                      alt={`Spread ${sp.page}`}
                      className="h-11 sm:h-14 w-auto object-cover"
                    />
                    <span className="absolute bottom-0.5 right-1 px-1 rounded bg-black/75 text-[10px] font-semibold text-white">
                      {sp.page}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
    </motion.div>
  );
}
