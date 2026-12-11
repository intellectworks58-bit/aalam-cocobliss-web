"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Grid,
  Map as MapIcon,
  Maximize2,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
  Columns2,
} from "lucide-react";
import { AALAM_PLOTS, AALAM_RECREATION_PARCELS, type AalamPlot } from "@/data/aalam-plots";
import { COCO_BLISS_PLOTS, type CocoBlissPlot } from "@/data/coco-bliss-plots";
import type { ProjectId } from "@/data/projects";
import { useAppModal } from "./AppContext";
import { LUXURY_EASE } from "./MotionPrimitives";

interface UnifiedPlotItem {
  id: string;
  label: string;
  subZone: string;
  sqFt: number;
  centDisplay: string;
  numericCent: number;
  category: string;
  note?: string;
}

export function PlotExplorer({ projectId }: { projectId: ProjectId }) {
  const { openEnquiry, openBrochure } = useAppModal();
  const isAalam = projectId === "aalam";

  const [searchQuery, setSearchQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<string>("All");
  const [sizeFilter, setSizeFilter] = useState<string>("All Sizes");
  const [sortBy, setSortBy] = useState<"plot" | "sqft-desc" | "sqft-asc">("plot");
  const [viewMode, setViewMode] = useState<"split" | "list" | "map">("split");
  const [selectedPlot, setSelectedPlot] = useState<UnifiedPlotItem | null>(null);
  const [mapZoom, setMapZoom] = useState(1);

  const normalizedPlots: UnifiedPlotItem[] = useMemo(() => {
    if (isAalam) {
      return AALAM_PLOTS.map((p: AalamPlot) => ({
        id: String(p.plotNo),
        label: `Plot #${p.plotNo}`,
        subZone: p.wing,
        sqFt: p.totalSqFt,
        centDisplay: `${p.cent} Cent ${p.remainderSqFt} Sq.Ft`,
        numericCent: p.decimalCents,
        category: p.category,
        note: p.printedNote,
      }));
    }
    return COCO_BLISS_PLOTS.map((p: CocoBlissPlot) => ({
      id: p.plotNo,
      label: `Plot ${p.plotNo}`,
      subZone: p.block,
      sqFt: p.sqFt,
      centDisplay: `${p.cent.toFixed(2)} Cents`,
      numericCent: p.cent,
      category: p.category,
    }));
  }, [isAalam]);

  const zoneOptions = isAalam
    ? ["All", "South Strip", "West Wing", "East Wing"]
    : ["All", "Block A", "Block B"];

  const sizeOptions = isAalam
    ? [
        "All Sizes",
        "Compact 7–9 Cent",
        "Standard 10+ Cent",
        "Corner & Prime 11–15 Cent",
      ]
    : [
        "All Sizes",
        "Compact 4–5 Cent",
        "Signature 5.5–6.9 Cent",
        "Corner & Estate 7–12.8 Cent",
      ];

  const filteredPlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = normalizedPlots.filter((item) => {
      const matchesZone = zoneFilter === "All" || item.subZone === zoneFilter;
      const matchesSize =
        sizeFilter === "All Sizes" || item.category === sizeFilter;
      const matchesQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        String(item.sqFt).includes(q);
      return matchesZone && matchesSize && matchesQuery;
    });

    if (sortBy === "sqft-desc") {
      return [...list].sort((a, b) => b.sqFt - a.sqFt);
    }
    if (sortBy === "sqft-asc") {
      return [...list].sort((a, b) => a.sqFt - b.sqFt);
    }
    return list;
  }, [normalizedPlots, searchQuery, zoneFilter, sizeFilter, sortBy]);

  const activeSelection = selectedPlot ?? filteredPlots[0] ?? normalizedPlots[0];

  const accentBg = isAalam ? "bg-[#7A1818]" : "bg-[#295A36]";
  const accentText = isAalam ? "text-[#7A1818]" : "text-[#295A36]";
  const surfaceBg = isAalam ? "bg-[#FAF3E3]" : "bg-[#FFFCE8]";
  const borderTint = isAalam ? "border-[#C79A3B]/35" : "border-[#D3A84C]/35";
  const mapImage = isAalam
    ? "/images/aalam/crops/layout-map.jpg"
    : "/images/coco-bliss/crops/layout-map.jpg";

  return (
    <section
      id="plot-explorer"
      className={`py-14 sm:py-16 px-4 sm:px-6 lg:px-8 ${surfaceBg} border-t border-black/10`}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Heading + Summary Badges */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs uppercase tracking-[0.2em] font-semibold ${
                isAalam
                  ? "bg-[#7A1818]/10 text-[#7A1818]"
                  : "bg-[#295A36]/10 text-[#295A36]"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Official Brochure Survey Data · Interactive Explorer</span>
            </span>

            <h2 className="font-monument text-[22px] font-bold text-[#1E1C1A]">
              {isAalam ? "Master Layout & 147 Villa Plots" : "Layout Map & 151 Villa Plots"}
            </h2>
            <p className="text-sm sm:text-base text-[#5A534C]">
              {isAalam
                ? `Explore all 147 survey-verified villa plots ranging from 3,444 to 6,628 Sq.Ft across South Strip, West Wing, and East Wing — surrounded by ${AALAM_RECREATION_PARCELS.length} landscaped recreational zones (Parcels 148–156).`
                : "Filter across Block A (A1–A73) and Block B (B1–B78) plots ranging from 1,845 to 5,605 Sq.Ft along 9.00m wide internal roads and Recreation Areas I–III."}
            </p>
          </div>

          {/* View Mode Controls */}
          <div className="flex items-center gap-1.5 bg-white/80 p-1.5 rounded-full border border-black/10 shadow-sm self-start">
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === "split"
                  ? `${accentBg} text-white`
                  : "text-[#5A534C] hover:text-[#1E1C1A]"
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Split View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === "list"
                  ? `${accentBg} text-white`
                  : "text-[#5A534C] hover:text-[#1E1C1A]"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Plots ({filteredPlots.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === "map"
                  ? `${accentBg} text-white`
                  : "text-[#5A534C] hover:text-[#1E1C1A]"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Layout Map</span>
            </button>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div
          className={`rounded-2xl bg-white/85 backdrop-blur-sm border ${borderTint} p-4 sm:p-5 shadow-sm space-y-4`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            {/* Search Box */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#5A534C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAalam
                    ? "Search plot no (e.g. 9, 46, 103) or Sq.Ft..."
                    : "Search plot (e.g. A1, B32) or Sq.Ft..."
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF4E6]/65 border border-black/10 text-sm text-[#1E1C1A] placeholder:text-[#5A534C]/60 focus:outline-none focus:border-[#7A1818]"
              />
            </div>

            {/* Wing / Block Filter Pills */}
            <div className="md:col-span-5 flex flex-wrap gap-1.5">
              {zoneOptions.map((zone) => {
                const active = zoneFilter === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setZoneFilter(zone)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? `${accentBg} text-white border-transparent shadow-sm`
                        : "bg-white text-[#5A534C] border-black/10 hover:border-black/30"
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-3 flex items-center justify-end gap-2">
              <label
                htmlFor={`sort-plots-${projectId}`}
                className="text-xs font-medium text-[#5A534C] shrink-0"
              >
                Sort:
              </label>
              <select
                id={`sort-plots-${projectId}`}
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "plot" | "sqft-desc" | "sqft-asc")
                }
                className="w-full sm:w-auto px-3 py-2 rounded-xl bg-[#FAF4E6]/70 border border-black/10 text-xs font-semibold text-[#1E1C1A] focus:outline-none"
              >
                <option value="plot">Plot Serial Order</option>
                <option value="sqft-desc">Largest Sq.Ft First</option>
                <option value="sqft-asc">Compact Sq.Ft First</option>
              </select>
            </div>
          </div>

          {/* Size Category Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#5A534C] font-semibold mr-1">
                Size Tier:
              </span>
              {sizeOptions.map((tier) => {
                const active = sizeFilter === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSizeFilter(tier)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#1E1C1A] text-white"
                        : "bg-[#FAF4E6] text-[#5A534C] hover:text-[#1E1C1A]"
                    }`}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-[#5A534C]">
              Showing <strong className="text-[#1E1C1A]">{filteredPlots.length}</strong> of{" "}
              {normalizedPlots.length} plots
            </span>
          </div>
        </div>

        {/* Split / Tabbed Workspace */}
        <div
          className={`grid gap-6 ${
            viewMode === "split" ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
          }`}
        >
          {/* Left: Filterable Plot Directory */}
          {viewMode !== "map" && (
            <div
              className={`${
                viewMode === "split" ? "lg:col-span-6" : "w-full"
              } rounded-2xl bg-white border ${borderTint} shadow-sm flex flex-col overflow-hidden`}
            >
              {/* Selected Plot Spotlight Bar */}
              {activeSelection && (
                <div className="p-4 sm:p-5 bg-gradient-to-r from-[#1E1C1A] to-[#2F2A26] text-[#FAF3E3] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6C46D] font-semibold">
                      Selected Specification · {activeSelection.subZone}
                    </span>
                    <div className="flex items-baseline gap-3 mt-0.5">
                      <h3 className="font-display text-[22px] font-bold text-white">
                        {activeSelection.label}
                      </h3>
                      <span className="text-sm font-medium text-[#E6C46D]">
                        {activeSelection.sqFt.toLocaleString()} Sq.Ft
                      </span>
                      <span className="text-xs text-white/75">
                        ({activeSelection.centDisplay})
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      openEnquiry({
                        project: isAalam ? "Aalam" : "Coco Bliss",
                        plotInterest: `${activeSelection.label} — ${activeSelection.sqFt.toLocaleString()} Sq.Ft (${activeSelection.centDisplay})`,
                      })
                    }
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5 shadow cursor-pointer ${accentBg}`}
                  >
                    <span>Enquire {activeSelection.label}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              )}

              {/* Scrollable Plot Grid / Table */}
              <div className="overflow-y-auto max-h-[540px] divide-y divide-black/5">
                {filteredPlots.length === 0 ? (
                  <div className="py-16 px-6 text-center text-sm text-[#5A534C]">
                    No plots match that filter. Try clearing the search box or switching wings.
                  </div>
                ) : (
                  <div
                    className={`p-3 grid gap-2 ${
                      viewMode === "list"
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {filteredPlots.map((plot) => {
                        const isSelected = activeSelection?.id === plot.id;
                        return (
                          <motion.button
                            key={plot.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, ease: LUXURY_EASE }}
                            type="button"
                            onClick={() => setSelectedPlot(plot)}
                            className={`text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                              isSelected
                                ? isAalam
                                  ? "bg-[#7A1818]/8 border-[#7A1818] shadow-sm"
                                  : "bg-[#295A36]/8 border-[#295A36] shadow-sm"
                                : "bg-[#FAF4E6]/45 border-black/8 hover:border-black/25 hover:bg-white"
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`font-display text-lg font-bold ${
                                    isSelected ? accentText : "text-[#1E1C1A]"
                                  }`}
                                >
                                  {plot.label}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/5 text-[#5A534C] font-medium">
                                  {plot.subZone}
                                </span>
                              </div>
                              <p className="text-xs text-[#5A534C] mt-0.5">
                                {plot.centDisplay}
                              </p>
                              {plot.note && (
                                <p className="text-[10px] text-[#7A1818]/80 mt-0.5">
                                  {plot.note}
                                </p>
                              )}
                            </div>

                            <div className="text-right shrink-0">
                              <span className="block text-sm font-bold text-[#1E1C1A]">
                                {plot.sqFt.toLocaleString()}
                              </span>
                              <span className="block text-[10px] uppercase tracking-wider text-[#5A534C]">
                                Sq. Ft
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Right: Interactive Zoomable Brochure Layout Map */}
          {viewMode !== "list" && (
            <div
              className={`${
                viewMode === "split" ? "lg:col-span-6" : "w-full"
              } rounded-2xl bg-[#181614] text-white border ${borderTint} shadow-lg overflow-hidden flex flex-col`}
            >
              {/* Map Control Header */}
              <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-black/30">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6C46D] font-semibold">
                    Master Survey Blueprint
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {isAalam
                      ? "Mannarkkad–Anaikatti Road · Plots 1–147 & Rec 148–156"
                      : "Blocks A & B · 9.00m Internal Roads & Rec Areas I–III"}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom Out Map"
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-sans tabular-nums px-1.5 min-w-[44px] text-center">
                    {Math.round(mapZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom In Map"
                    onClick={() => setMapZoom((z) => Math.min(2.75, Number((z + 0.35).toFixed(2))))}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Reset Map Zoom"
                    onClick={() => setMapZoom(1)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Inspect Full Page 10 in Brochure Studio"
                    onClick={() => openBrochure(projectId, 10)}
                    className="p-2 rounded-lg bg-[#C79A3B] text-[#1E1C1A] hover:brightness-105 cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scroll/Zoom Map Viewport */}
              <div className="relative flex-1 overflow-auto min-h-[380px] max-h-[560px] bg-[#1D281D] flex items-center justify-center p-2">
                <motion.div
                  animate={{ scale: mapZoom }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  style={{ transformOrigin: "top left" }}
                  className="w-full"
                >
                  <img
                    src={mapImage}
                    alt={`${isAalam ? "Aalam" : "Coco Bliss"} Master Layout Map`}
                    className="w-full h-auto rounded-lg shadow-2xl"
                  />
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
