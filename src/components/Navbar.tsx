"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Menu, X, ArrowUpRight, Trees, Palmtree, Sparkles } from "lucide-react";
import { useAppModal } from "./AppContext";
import { LUXURY_EASE } from "./MotionPrimitives";

const NAV_ITEMS = [
  { href: "/", label: "Collection", icon: Sparkles },
  { href: "/aalam", label: "AALAM Villas", icon: Trees },
  { href: "/coco-bliss", label: "Coco Bliss", icon: Palmtree },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBrochure, openEnquiry } = useAppModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeProject =
    pathname.startsWith("/coco-bliss")
      ? "coco-bliss"
      : pathname.startsWith("/aalam")
      ? "aalam"
      : "aalam";

  const activeEnquiryProject =
    pathname.startsWith("/coco-bliss")
      ? "Coco Bliss"
      : pathname.startsWith("/aalam")
      ? "Aalam"
      : "Both Projects";

  const isCoco = pathname.startsWith("/coco-bliss");

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF4E6]/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(30,28,26,0.08)] border-b border-[#1E1C1A]/10 py-2.5"
          : "bg-gradient-to-b from-[#1E1C1A]/65 via-[#1E1C1A]/25 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              scrolled
                ? isCoco
                  ? "bg-[#295A36] border-[#D3A84C]/50 text-[#FFFCE8]"
                  : "bg-[#7A1818] border-[#C79A3B]/50 text-[#FAF3E3]"
                : "bg-white/15 backdrop-blur-md border-white/30 text-white"
            }`}
          >
            <span className="font-monument font-bold text-lg">A</span>
          </div>
          <div className="leading-tight">
            <span
              className={`block font-monument text-sm sm:text-base font-bold tracking-[0.12em] transition-colors ${
                scrolled ? "text-[#1E1C1A]" : "text-white drop-shadow"
              }`}
            >
              AALAM &amp; COCO BLISS
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.26em] font-medium transition-colors ${
                scrolled ? "text-[#7A1818]" : "text-white/85"
              }`}
            >
              Anaikatti · Western Ghats
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center p-1 rounded-full border transition-all ${
            scrolled
              ? "bg-[#1E1C1A]/5 border-[#1E1C1A]/10"
              : "bg-black/25 backdrop-blur-md border-white/20"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? "text-white"
                    : scrolled
                    ? "text-[#1E1C1A]/80 hover:text-[#1E1C1A]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      item.href === "/coco-bliss"
                        ? "bg-[#295A36]"
                        : item.href === "/aalam"
                        ? "bg-[#7A1818]"
                        : "bg-[#1E1C1A]"
                    }`}
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openBrochure(activeProject, 1)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
              scrolled
                ? "border-[#1E1C1A]/20 text-[#1E1C1A] hover:border-[#7A1818] hover:bg-[#7A1818]/5"
                : "border-white/35 bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Brochures</span>
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openEnquiry({ project: activeEnquiryProject })}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5 shadow-lg cursor-pointer transition-colors ${
              isCoco
                ? "bg-[#295A36] hover:bg-[#20482A] shadow-[#295A36]/25"
                : "bg-[#7A1818] hover:bg-[#5E1111] shadow-[#7A1818]/25"
            }`}
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((v) => !v)}
          className={`md:hidden p-2 rounded-full border transition-colors ${
            scrolled
              ? "border-[#1E1C1A]/20 text-[#1E1C1A] bg-white/60"
              : "border-white/30 text-white bg-black/25 backdrop-blur-md"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="md:hidden bg-[#FAF4E6]/98 backdrop-blur-xl border-b border-[#1E1C1A]/10 overflow-hidden shadow-xl"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                      isActive
                        ? "bg-[#7A1818] text-white"
                        : "text-[#1E1C1A] hover:bg-[#1E1C1A]/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-2 grid grid-cols-2 gap-2.5 border-t border-[#1E1C1A]/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBrochure(activeProject, 1);
                  }}
                  className="px-4 py-3 rounded-xl border border-[#1E1C1A]/20 text-[#1E1C1A] text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Brochures</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry({ project: activeEnquiryProject });
                  }}
                  className="px-4 py-3 rounded-xl bg-[#7A1818] text-white text-sm font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
