"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { SITE_GALLERY_PHOTOS } from "@/data/projects";
import { LUXURY_EASE, OrnamentalRibbonHeader, Reveal } from "./MotionPrimitives";

export function SitePanoramaGallery({
  accent = "aalam",
}: {
  accent?: "aalam" | "coco-bliss";
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = SITE_GALLERY_PHOTOS[selectedIdx];
  const isCoco = accent === "coco-bliss";

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight")
        setSelectedIdx((i) => (i + 1) % SITE_GALLERY_PHOTOS.length);
      if (e.key === "ArrowLeft")
        setSelectedIdx(
          (i) =>
            (i - 1 + SITE_GALLERY_PHOTOS.length) % SITE_GALLERY_PHOTOS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <section
      className={`py-14 sm:py-16 border-y border-[#C79A3B]/35 ${
        isCoco ? "bg-[#F7F1D5]" : "bg-[#F3E8CE]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <OrnamentalRibbonHeader
              title="On-Site Drone & Gateway Photography"
              theme={isCoco ? "coco-bliss" : "aalam"}
            />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241E1A]">
              Real Progress on Ground in Anaikatti
            </h2>
            <p className="text-sm text-[#5C5248]">
              Inspect our actual built laterite entrance archway, curving estate avenues, terraced plot layout, and lush misty mountain foothills.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold flex items-center gap-2 self-start cursor-pointer transition shadow-sm ${
              isCoco
                ? "bg-[#295A36] text-white hover:bg-[#1E4728]"
                : "bg-[#7A1818] text-white hover:bg-[#5E1111]"
            }`}
          >
            <Maximize2 className="w-4 h-4" />
            <span>Open Full-Size Photo</span>
          </button>
        </Reveal>

        {/* Full-Width Active Photo Stage */}
        <div className="rounded-3xl overflow-hidden border-2 border-[#C79A3B]/55 bg-white shadow-[0_20px_50px_rgba(36,30,26,0.12)]">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-[#E8DEC3]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.image}
                src={activePhoto.image}
                alt={activePhoto.title}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full object-cover cursor-zoom-in"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
              <div className="bg-[#FAF3E3]/92 backdrop-blur-md px-4 py-2 rounded-2xl border border-[#C79A3B]/50 shadow">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1818] font-bold">
                  Frame {String(selectedIdx + 1).padStart(2, "0")} /{" "}
                  {SITE_GALLERY_PHOTOS.length} · {activePhoto.tag}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#241E1A]">
                  {activePhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous Site Frame"
                  onClick={() =>
                    setSelectedIdx(
                      (i) =>
                        (i - 1 + SITE_GALLERY_PHOTOS.length) %
                        SITE_GALLERY_PHOTOS.length
                    )
                  }
                  className="p-2.5 rounded-full bg-[#FAF3E3]/90 hover:bg-white text-[#241E1A] shadow cursor-pointer transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next Site Frame"
                  onClick={() =>
                    setSelectedIdx((i) => (i + 1) % SITE_GALLERY_PHOTOS.length)
                  }
                  className="p-2.5 rounded-full bg-[#FAF3E3]/90 hover:bg-white text-[#241E1A] shadow cursor-pointer transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Warm Parchment Thumbnail Rail */}
          <div className="p-3 bg-[#FAF3E3] border-t border-[#C79A3B]/30 grid grid-cols-4 sm:grid-cols-7 gap-2">
            {SITE_GALLERY_PHOTOS.map((photo, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={photo.image}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                    active
                      ? isCoco
                        ? "border-[#295A36] scale-[1.03] shadow-md"
                        : "border-[#7A1818] scale-[1.03] shadow-md"
                      : "border-black/10 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Uncropped Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#1B1612]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between text-[#FAF3E3]">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#E6C46D] font-semibold">
                  {activePhoto.tag}
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold">
                  {activePhoto.title}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close Full Screen View"
                onClick={() => setLightboxOpen(false)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div
              className="flex-1 flex items-center justify-center my-4 relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (i) =>
                      (i - 1 + SITE_GALLERY_PHOTOS.length) %
                      SITE_GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 text-white cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={`lb-${activePhoto.image}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((i) => (i + 1) % SITE_GALLERY_PHOTOS.length)
                }
                className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 text-white cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
