import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BrochurePreviewModal } from "@/components/BrochurePreviewModal";
import { EnquiryModal } from "@/components/EnquiryModal";

export const metadata: Metadata = {
  title: "Aalam & Coco Bliss | Luxury Villas & EcoSerenity Plots · Anaikatti",
  description:
    "Explore Aalam Resorts & Villas (33-acre wellness retreat) and Coco Bliss EcoSerenity Villas & Plots (RERA K-RERA/PRJ/PKD/132/2025) nestled in the Western Ghats of Anaikatti.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-[#141414] selection:bg-[#141414] selection:text-white">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BrochurePreviewModal />
          <EnquiryModal />
        </AppProvider>
      </body>
    </html>
  );
}
