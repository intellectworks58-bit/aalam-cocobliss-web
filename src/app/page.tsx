import type { Metadata } from "next";
import { PortalView } from "@/components/PortalView";

export const metadata: Metadata = {
  title: "AALAM & Coco Bliss | Luxury Retreats & Plots in Anaikatti",
  description:
    "Compare Aalam Resorts & Villas (33 Acres, 147 plots) and Coco Bliss EcoSerenity Villas & Plots (RERA K-RERA/PRJ/PKD/132/2025, 151 plots). Preview brochures and enquire online.",
};

export default function HomePage() {
  return <PortalView />;
}
