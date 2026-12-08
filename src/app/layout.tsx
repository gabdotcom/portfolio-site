import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Aspiring Network Engineer`,
    template: `%s · ${site.name} / Network Portfolio`,
  },
  description: site.description,
  keywords: [
    "network engineer",
    "CCNA",
    "Cisco Packet Tracer",
    "networking portfolio",
    "VLAN",
    "inter-VLAN routing",
    "network labs",
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} / Network Portfolio`,
    title: `${site.name} — Aspiring Network Engineer`,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "GAB//NET — a documented Packet Tracer lab portfolio by Gabriel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Aspiring Network Engineer`,
    description: site.description,
    images: ["/og.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#05090e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm border border-cyan-300/40 bg-[#05090e] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <div className="pointer-events-none fixed inset-0 -z-20 bg-grid" />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-glow" />

        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
