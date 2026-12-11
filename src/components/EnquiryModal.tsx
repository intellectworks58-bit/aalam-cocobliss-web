"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Compass, ShieldCheck } from "lucide-react";
import { useAppModal } from "./AppContext";
import { EnquiryForm } from "./EnquiryForm";
import { LUXURY_EASE } from "./MotionPrimitives";

export function EnquiryModal() {
  const { enquiryModal, closeEnquiry } = useAppModal();
  const { isOpen, defaultProject, plotInterest } = enquiryModal;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeEnquiry]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeEnquiry}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Project Enquiry Dialog"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#FAF4E6] border border-[#C79A3B]/45 shadow-[0_30px_90px_rgba(0,0,0,0.45)] overflow-hidden"
          >
            {/* Header Strip */}
            <div className="bg-gradient-to-r from-[#243C28] via-[#1E1C1A] to-[#7A1818] px-6 py-5 text-[#FAF3E3] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E6C46D] font-semibold">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Anaikatti Private Visit &amp; Plot Desk</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Request Project Dossier &amp; Visit
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close Enquiry Modal"
                onClick={closeEnquiry}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <EnquiryForm
                key={`${defaultProject}-${plotInterest ?? ""}`}
                defaultProject={defaultProject}
                plotInterest={plotInterest}
                compact
              />

              <div className="flex items-center justify-center gap-2 text-xs text-[#5A534C] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#295A36]" />
                <span>
                  Direct developer desk · Zero third-party spam · www.aalamworld.com
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
