import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Karvaan Peaks | Mountain trips in northern Pakistan", template: "%s | Karvaan Peaks" },
  description: "Small-group trips to Hunza, Fairy Meadows, Skardu, Rakaposhi, Chitral and K2 Base Camp, with local guides and time to adjust to the altitude.",
};
export const viewport: Viewport = { themeColor: "#0a1916" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-[60] rounded bg-white p-3 text-juniper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
