import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

// Poster-weight condensed display, clean grotesk body, mono for the "developer" labels.
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: profile.siteTitle,
  description: profile.siteDescription,
  openGraph: { title: profile.siteTitle, description: profile.siteDescription, type: "website" },
};
export const viewport: Viewport = { themeColor: "#ff6a00", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#about" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
