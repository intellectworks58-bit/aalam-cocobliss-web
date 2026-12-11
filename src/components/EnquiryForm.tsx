"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import type { EnquiryProjectChoice } from "@/app/api/enquiry/route";
import { submitLead } from "@/lib/submitLead";
import { PROJECTS } from "@/data/projects";

const POPULAR_CITIES = [
  "Coimbatore",
  "Chennai",
  "Bengaluru",
  "Palakkad",
  "Kochi",
];

function sanitizePhoneInput(value: string): string {
  const hasPlus = value.startsWith("+");
  const digitsOnly = value.replace(/\D/g, "").slice(0, 15);
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
}

function validatePhoneNumber(value: string): { valid: boolean; message?: string } {
  if (!value) {
    return { valid: false, message: "Please enter your phone number." };
  }
  if (/[a-zA-Z]/.test(value)) {
    return { valid: false, message: "Only numbers are allowed in the phone field." };
  }
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return { valid: false, message: "Enter a valid 10-to-15 digit phone number." };
  }
  if (/^(\d)\1+$/.test(digits)) {
    return { valid: false, message: "Please enter a valid, active phone number." };
  }
  if (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) {
    return { valid: false, message: "Indian mobile numbers must start with 6, 7, 8, or 9." };
  }
  if (digits.length === 12 && digits.startsWith("91") && !/^91[6-9]\d{9}$/.test(digits)) {
    return { valid: false, message: "Enter a valid +91 mobile number." };
  }
  return { valid: true };
}

interface EnquiryFormProps {
  defaultProject?: EnquiryProjectChoice;
  plotInterest?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface SubmissionSuccess {
  id: string;
  createdAt: string;
  project: EnquiryProjectChoice;
  city: string;
  whatsappUrl?: string;
}

export function EnquiryForm({
  defaultProject = "Aalam",
  plotInterest,
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState<EnquiryProjectChoice>(defaultProject);
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const phoneCheck = validatePhoneNumber(phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPhoneTouched(true);

    if (!phoneCheck.valid) {
      setError(phoneCheck.message ?? "Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          project,
          city,
          plotInterest,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Please verify all fields and try again.");
      } else {
        await submitLead({
          id: data.id,
          name,
          phone,
          city,
          project,
          plotInterest,
          notes,
          source: "Website Enquiry",
        });
        setSuccess({
          id: data.id,
          createdAt: data.createdAt,
          project: data.project,
          city: data.city,
          whatsappUrl: data.whatsappUrl,
        });
      }
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    const downloadProject =
      success.project === "Coco Bliss"
        ? PROJECTS["coco-bliss"]
        : PROJECTS["aalam"];

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl bg-[#FAF3E3] border border-[#C79A3B]/45 p-6 sm:p-8 text-center space-y-5 shadow-inner"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-[#243C28] text-[#FAF3E3] flex items-center justify-center shadow-lg">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] bg-[#7A1818]/10 text-[#7A1818]">
            Enquiry Confirmed · {success.id}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
            Thank You, {name}
          </h3>
          <p className="text-sm text-[#5A534C] max-w-md mx-auto">
            Your enquiry for{" "}
            <strong className="text-[#1E1C1A]">{success.project}</strong> from{" "}
            <strong className="text-[#1E1C1A]">{success.city}</strong>{" "}
            {plotInterest ? `(${plotInterest}) ` : ""}
            has been registered at{" "}
            <span className="font-medium text-[#1E1C1A]">{phone}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={downloadProject.brochurePdfUrl}
            download={downloadProject.brochureFilename}
            className="px-5 py-2.5 rounded-full bg-[#7A1818] text-white text-sm font-semibold flex items-center gap-2 hover:bg-[#5E1111] transition shadow"
          >
            <Download className="w-4 h-4" />
            <span>Download {downloadProject.name} Brochure</span>
          </a>

          {success.whatsappUrl && (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#25D366] text-[#112618] text-sm font-semibold flex items-center gap-2 hover:brightness-95 transition shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Continue on WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setName("");
              setPhone("");
              setCity("");
              setNotes("");
            }}
            className="px-4 py-2.5 rounded-full border border-[#1E1C1A]/20 text-sm font-medium text-[#1E1C1A] hover:bg-black/5 cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {plotInterest && (
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#C79A3B]/15 border border-[#C79A3B]/40 text-xs sm:text-sm font-medium text-[#563826]">
          <Sparkles className="w-4 h-4 text-[#7A1818] shrink-0" />
          <span>
            Selected Plot Reference: <strong>{plotInterest}</strong>
          </span>
        </div>
      )}

      {/* Project Selection Cards */}
      <div className="space-y-1.5">
        <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5A534C]">
          Select Project *
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(["Aalam", "Coco Bliss", "Both Projects"] as EnquiryProjectChoice[]).map(
            (choice) => {
              const selected = project === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setProject(choice)}
                  className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all text-center cursor-pointer ${
                    selected
                      ? choice === "Coco Bliss"
                        ? "bg-[#295A36] border-[#295A36] text-white shadow-md"
                        : choice === "Aalam"
                        ? "bg-[#7A1818] border-[#7A1818] text-white shadow-md"
                        : "bg-[#1E1C1A] border-[#1E1C1A] text-white shadow-md"
                      : "bg-white/80 border-[#1E1C1A]/15 text-[#1E1C1A] hover:border-[#C79A3B]"
                  }`}
                >
                  {choice}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Name + Phone Row */}
      <div className={`grid grid-cols-1 ${compact ? "gap-3.5" : "sm:grid-cols-2 gap-4"}`}>
        <div className="space-y-1.5">
          <label
            htmlFor={`enquiry-name-${compact ? "modal" : "page"}`}
            className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5A534C]"
          >
            Your Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#5A534C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id={`enquiry-name-${compact ? "modal" : "page"}`}
              name="name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik Subramanian"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1E1C1A]/15 text-sm text-[#1E1C1A] placeholder:text-[#5A534C]/55 focus:outline-none focus:border-[#7A1818] focus:ring-2 focus:ring-[#7A1818]/15"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`enquiry-phone-${compact ? "modal" : "page"}`}
              className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5A534C]"
            >
              Phone Number *
            </label>
            {phone.length > 0 && phoneCheck.valid && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#295A36]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified</span>
              </span>
            )}
          </div>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#5A534C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id={`enquiry-phone-${compact ? "modal" : "page"}`}
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              maxLength={16}
              required
              value={phone}
              onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))}
              onBlur={() => setPhoneTouched(true)}
              placeholder="e.g. 9876543210"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border text-sm text-[#1E1C1A] placeholder:text-[#5A534C]/55 focus:outline-none focus:ring-2 ${
                phoneTouched && phone.length > 0 && !phoneCheck.valid
                  ? "border-[#7A1818] focus:border-[#7A1818] focus:ring-[#7A1818]/15"
                  : phoneCheck.valid
                  ? "border-[#295A36]/60 focus:border-[#295A36] focus:ring-[#295A36]/15"
                  : "border-[#1E1C1A]/15 focus:border-[#7A1818] focus:ring-[#7A1818]/15"
              }`}
            />
          </div>
          {phoneTouched && phone.length > 0 && !phoneCheck.valid && (
            <p className="text-[11px] font-medium text-[#7A1818]">
              {phoneCheck.message}
            </p>
          )}
        </div>
      </div>

      {/* City Input + Quick Tap Chips */}
      <div className="space-y-2">
        <label
          htmlFor={`enquiry-city-${compact ? "modal" : "page"}`}
          className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5A534C]"
        >
          City *
        </label>
        <div className="relative">
          <MapPin className="w-4 h-4 text-[#5A534C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id={`enquiry-city-${compact ? "modal" : "page"}`}
            name="city"
            type="text"
            required
            minLength={2}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city (e.g. Coimbatore)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1E1C1A]/15 text-sm text-[#1E1C1A] placeholder:text-[#5A534C]/55 focus:outline-none focus:border-[#7A1818] focus:ring-2 focus:ring-[#7A1818]/15"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_CITIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${
                city.toLowerCase() === c.toLowerCase()
                  ? "bg-[#1E1C1A] text-white border-[#1E1C1A]"
                  : "bg-white/75 text-[#5A534C] border-[#1E1C1A]/15 hover:border-[#7A1818]/45"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Note */}
      {!compact && (
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-notes"
            className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5A534C]"
          >
            Preference / Site Visit Request (Optional)
          </label>
          <input
            id="enquiry-notes"
            name="notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Weekend site visit, managed rental info, corner plot availability"
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1E1C1A]/15 text-sm text-[#1E1C1A] placeholder:text-[#5A534C]/55 focus:outline-none focus:border-[#7A1818] focus:ring-2 focus:ring-[#7A1818]/15"
          />
        </div>
      )}

      {error && (
        <p className="text-xs sm:text-sm font-medium text-[#7A1818] bg-[#7A1818]/10 px-3.5 py-2.5 rounded-xl border border-[#7A1818]/20">
          {error}
        </p>
      )}

      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full py-3.5 px-6 rounded-xl text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl transition cursor-pointer disabled:opacity-60 ${
          project === "Coco Bliss"
            ? "bg-[#295A36] hover:bg-[#20492B] shadow-[#295A36]/20"
            : "bg-[#7A1818] hover:bg-[#5E1111] shadow-[#7A1818]/20"
        }`}
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Enquiry &amp; Unlock Brochure Access</span>
          </>
        )}
      </motion.button>
    </form>
  );
}
