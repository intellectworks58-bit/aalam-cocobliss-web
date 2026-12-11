import type { Metadata } from "next";
import { CocoBlissView } from "@/components/CocoBlissView";

export const metadata: Metadata = {
  title: "Coco Bliss | EcoSerenity Villas & Plots · RERA Registered · Anaikatti",
  description:
    "Explore Coco Bliss in Anaikatti (K-RERA/PRJ/PKD/132/2025): Clubhouse, Swimming Pool, Luxury Villas, 12 categorized amenities, smart OTP security, 151 plot Area Details (Blocks A & B), and downloadable PDF brochure.",
};

export default function CocoBlissPage() {
  return <CocoBlissView />;
}
