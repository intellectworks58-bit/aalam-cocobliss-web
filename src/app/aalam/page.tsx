import type { Metadata } from "next";
import { AalamView } from "@/components/AalamView";

export const metadata: Metadata = {
  title: "AALAM Resorts & Villas | 33-Acre Wellness Retreat · Anaikatti",
  description:
    "Explore Aalam Resorts & Villas in Anaikatti: 33 acres, Managed Rental Program (You Own · We Manage · We Share), 147 residential villa plots, wellness & adventure amenities, and downloadable brochure.",
};

export default function AalamPage() {
  return <AalamView />;
}
