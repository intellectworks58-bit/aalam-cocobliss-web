"use client";

import React from "react";
import { Compass, Download, Sparkles, ShieldCheck } from "lucide-react";
import type { EnquiryProjectChoice } from "@/app/api/enquiry/route";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./MotionPrimitives";
import { useAppModal } from "./AppContext";

export function EnquirySection({
  defaultProject = "Both Projects",
}: {
  defaultProject?: EnquiryProjectChoice;
}) {
  const { openBrochure } = useAppModal();
  const isCoco = defaultProject === "Coco Bliss";

  return (
    <section
      id="enquiry"
      className={`py-14 sm:py-16 px-4 sm:px-6 lg:px-8 ${
        isCoco ? "bg-[#FFFCE8]" : "bg-[#FAF3E3]"
      } border-t border-black/10`}
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="rounded-3xl bg-white border border-[#C79A3B]/35 shadow-[0_24px_80px_rgba(30,28,26,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Narrative Panel */}
            <div
              className={`lg:col-span-5 p-8 sm:p-10 text-[#FAF3E3] flex flex-col justify-between space-y-8 relative overflow-hidden ${
                isCoco
                  ? "bg-gradient-to-br from-[#295A36] via-[#21452B] to-[#3B2619]"
                  : "bg-gradient-to-br from-[#7A1818] via-[#4D1212] to-[#243C28]"
              }`}
            >
              <div className="space-y-4 relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-monument uppercase tracking-[0.2em] font-semibold text-[#E6C46D]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Direct Project Enquiry</span>
                </span>
                <h2 className="font-monument text-2xl sm:text-4xl font-bold leading-tight text-white">
                  Plan Your Visit to Anaikatti&apos;s Hidden Crown
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  Share your Name, Phone Number, Preferred Project, and City to request current plot availability, Managed Rental details, or a guided weekend site visit.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="p-4 rounded-2xl bg-black/25 border border-white/10 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-[#E6C46D] font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>Official Credentials</span>
                  </div>
                  <p className="text-white/85">
                    Aalam Web: <strong>www.aalamworld.com</strong>
                  </p>
                  <p className="text-white/85">
                    Coco Bliss RERA: <strong>K-RERA/PRJ/PKD/132/2025</strong>
                  </p>
                  <p className="text-white/75 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#77D48C]" />
                    <span>Private Site Visits · By Appointment in Anaikatti</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openBrochure(isCoco ? "coco-bliss" : "aalam", 1)
                    }
                    className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Preview &amp; Download Brochures</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-[#FAF4E6]/45">
              <EnquiryForm defaultProject={defaultProject} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
