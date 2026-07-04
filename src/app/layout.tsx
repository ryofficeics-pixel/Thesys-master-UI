import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import RightRail from "@/components/layout/RightRail";
import BottomTicker from "@/components/layout/BottomTicker";

export const metadata: Metadata = {
  title: "THESYS — Trade the Probability.",
  description: "Unified trading dashboard — monitoring, signals, and analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bg-base text-text-primary antialiased">
        {/* ── Fixed left sidebar ──────────────────────────────────────────── */}
        <Sidebar />

        {/* ── Fixed right rail ────────────────────────────────────────────── */}
        <RightRail />

        {/* ── Main content area (between sidebar and right rail) ──────────── */}
        <div className="ml-[200px] mr-[330px] min-h-screen flex flex-col">
          {/* Sticky top bar */}
          <TopBar />

          {/* Page content — padded above bottom ticker */}
          <main className="flex-1 overflow-y-auto pb-8 px-5 pt-5">
            {children}
          </main>
        </div>

        {/* ── Sticky bottom ticker bar ────────────────────────────────────── */}
        <BottomTicker />
      </body>
    </html>
  );
}
