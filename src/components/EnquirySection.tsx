"use client";

import React from "react";
import { Download, ShieldCheck } from "lucide-react";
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
      className="nav-scroll-target relative isolate overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#E5E7EB]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/images/banners/aalam-valley-mist.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-sm border border-white/70 shadow-[0_24px_70px_rgba(17,24,39,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Narrative Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 text-white flex flex-col justify-between gap-7 relative overflow-hidden bg-[#141414]">
              <img
                src={isCoco ? "/images/banners/coco-gate-palms.jpg" : "/images/banners/aalam-valley-mist.jpg"}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#10100F]/90 via-[#10100F]/82 to-[#10100F]/75" />
              <div className="space-y-4 relative z-10">
                <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D1D5DB]">
                  <span aria-hidden="true" className="h-px w-5 bg-[#9CA3AF]" />
                  <span>Direct Project Enquiry</span>
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  Plan Your Visit to Anaikatti&apos;s Hidden Crown
                </h2>
                <p className="text-sm text-white/75 leading-relaxed">
                  Share your Name, Phone Number, Preferred Project, and City to request current plot availability, Managed Rental details, or a guided weekend site visit.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs sm:text-sm">
                  <div className="text-[#D1D5DB] text-[11px] uppercase tracking-[0.16em] font-semibold">
                    Official Credentials
                  </div>
                  <p className="text-white/85">
                    Aalam Web: <strong>www.aalamworld.com</strong>
                  </p>
                  <p className="text-white/85">
                    Coco Bliss RERA: <strong>K-RERA/PRJ/PKD/132/2025</strong>
                  </p>
                  <p className="text-white/75 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#D1D5DB]" />
                    <span>Private Site Visits · By Appointment in Anaikatti</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openBrochure(isCoco ? "coco-bliss" : "aalam", 1)
                    }
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Preview &amp; Download Brochures</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-9 bg-[#F7F7F8]/95">
              <EnquiryForm defaultProject={defaultProject} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
