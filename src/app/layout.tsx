import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import XPNotification from "@/components/XPNotification";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TruePhonetics v2 — Gamified Phonetics Learning",
  description: "Master English phonetics with real-time mouth tracking, streaks, levels, and challenges. The addictive way to perfect your pronunciation.",
  keywords: ["phonetics", "pronunciation", "English", "learning", "mouth tracking", "gamified"],
  openGraph: {
    title: "TruePhonetics v2",
    description: "Master English phonetics with game mechanics. Streaks, levels, and real-time feedback.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0ea5e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <TopNav />
        <main className="md:pt-16 pb-20 md:pb-0 min-h-screen">
          {children}
        </main>
        <XPNotification />
        <canvas id="confetti-canvas" />
      </body>
    </html>
  );
}
