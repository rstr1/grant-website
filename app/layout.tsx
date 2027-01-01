import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, pageMetadata } from "./lib/seo";
import { Analytics } from "@vercel/analytics/react"
import "./globals.css";
import React from "react";
import Navbar from "./navbar";
import BackLink from "./lib/back-link";
import CursorGlow from "./lib/cursor-glow";

import { Jost, Playfair_Display, Inter, Jacquard_12, Geist, Geist_Mono } from "next/font/google";

const jost = Jost({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-jost' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jacquard = Jacquard_12({ subsets: ["latin"], weight: "400", variable: "--font-jacquard" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  // Text and share tags for the home page. Other pages override all of it
  // except the base URL and title template.
  ...pageMetadata("", `${SITE_NAME} | Software Engineer`, "Grant Dong is a software engineer in Sydney. Projects, photography, music reviews and resume."),
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Software Engineer`, template: `%s | ${SITE_NAME}` },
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
          ${jost.variable}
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
