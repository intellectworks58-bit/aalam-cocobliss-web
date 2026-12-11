"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Menu, X, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { LUXURY_EASE } from "./MotionPrimitives";

const NAV_ITEMS = [
  { href: "/#projects", label: "Projects", match: ["/aalam", "/coco-bliss"] },
  { href: "/#explore", label: "Explore", match: [] as string[] },
  { href: "/#brochures", label: "Brochures", match: [] as string[] },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBrochure, openEnquiry } = useAppModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("/#projects");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveNav("/#projects");
      return;
    }

    const hash = window.location.hash;
    if (NAV_ITEMS.some((item) => item.href === `/${hash}`)) {
      setActiveNav(`/${hash}`);
    }

    if (!("IntersectionObserver" in window)) return;

    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.href.split("#")[1]))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveNav(`/#${current.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const activeProject = pathname.startsWith("/coco-bliss")
    ? "coco-bliss"
    : "aalam";

  const activeEnquiryProject = pathname.startsWith("/coco-bliss")
    ? "Coco Bliss"
    : pathname.startsWith("/aalam")
    ? "Aalam"
    : "Both Projects";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-white/94 backdrop-blur-xl shadow-[0_6px_24px_rgba(17,24,39,0.06)] border-b border-[#E5E7EB] py-2"
          : "bg-gradient-to-b from-black/60 via-black/25 to-transparent py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo + Title */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div
            className={`rounded-lg px-2 py-1 border transition-colors ${
              scrolled
                ? "bg-white border-[#E5E7EB]"
                : "bg-white/95 border-white/40 shadow-sm"
            }`}
          >
            <img
              src={PROJECTS.aalam.logoImage}
              alt="AALAM Resorts & Villas Logo"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <span
              className={`block text-[9px] uppercase tracking-[0.18em] font-medium transition-colors ${
                scrolled ? "text-[#6B7280]" : "text-white/80"
              }`}
            >
              Anaikatti · Western Ghats
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center p-1 rounded-full border transition-all ${
            scrolled
              ? "bg-[#F7F7F8] border-[#E5E7EB]"
              : "bg-black/30 backdrop-blur-md border-white/20"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname !== "/"
                ? item.match.some((m) => pathname.startsWith(m))
                : activeNav === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveNav(item.href)}
                className={`relative isolate px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium flex items-center transition-colors ${
                  isActive
                    ? "text-white"
                    : scrolled
                    ? "text-[#4B5563] hover:text-[#141414]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#141414]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openBrochure(activeProject, 1)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
              scrolled
                ? "border-[#E5E7EB] text-[#141414] hover:bg-[#F7F7F8]"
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
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors ${
              scrolled
                ? "bg-[#141414] hover:bg-[#262626] text-white"
                : "bg-white hover:bg-[#F7F7F8] text-[#141414]"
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
          className={`lg:hidden p-2 rounded-full border transition-colors ${
            scrolled
              ? "border-[#E5E7EB] text-[#141414] bg-white"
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
            className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-[#E5E7EB] overflow-hidden shadow-xl"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname !== "/"
                    ? item.match.some((m) => pathname.startsWith(m))
                    : activeNav === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.href);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center px-4 py-3 rounded-xl font-medium transition-colors ${
                      isActive
                        ? "bg-[#141414] text-white"
                        : "text-[#141414] hover:bg-[#F7F7F8]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-2 grid grid-cols-2 gap-2.5 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBrochure(activeProject, 1);
                  }}
                  className="px-4 py-3 rounded-xl border border-[#E5E7EB] text-[#141414] text-sm font-semibold flex items-center justify-center gap-2"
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
                  className="px-4 py-3 rounded-xl bg-[#141414] text-white text-sm font-semibold flex items-center justify-center gap-1.5"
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
