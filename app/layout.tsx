import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react"
import "./globals.css";
import React from "react";
import Navbar from "./navbar";
import BackLink from "./lib/back-link";
import CursorGlow from "./lib/cursor-glow";

import { Jost, Poppins, Playfair_Display, Inter, Jacquard_12, Geist, Geist_Mono } from "next/font/google";

const jost = Jost({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-jost' });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jacquard = Jacquard_12({ subsets: ["latin"], weight: "400", variable: "--font-jacquard" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Grant's Website",
  description: "Personal website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="
    overflow-auto
    bg-forest
    text-sage
    scrollbar-hide
    ">
      {/* bg-[url('/photography/faded_flower_extended_sky.png')] */}
      <body className={`
          ${jost}
          ${poppins}
          ${playfair.variable}
          ${inter.variable}
          ${jacquard.variable}
          ${geist.variable}
          ${geistMono.variable}
          bg-forest
          text-sage
          font-geist
        `}>
        <CursorGlow />
        <Navbar />
        <BackLink />
        <div className="min-h-screen">
          {children}
          <Analytics/>
        </div>
      </body>
    </html>
  );
}
