import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

import { LinkUpIntro } from "@/components/link-up-intro";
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
    default: `${site.name} | Entry-Level NOC & Network Operations`,
    template: `%s · ${site.name} / Network Portfolio`,
  },
  description: site.description,
  applicationName: `${site.name} / Network Portfolio`,
  keywords: [
    "entry-level NOC",
    "network operations",
    "network engineer",
    "CCNA",
    "Cisco Packet Tracer",
    "networking portfolio",
    "VLAN",
    "VTP",
    "STP",
    "inter-VLAN routing",
    "network troubleshooting",
    "Legazpi City",
  ],
  authors: [{ name: site.fullName, url: site.linkedin }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} / Network Portfolio`,
    title: `${site.name} | Entry-Level NOC & Network Operations`,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Gabriel Reyes, BSIT graduate building toward entry-level NOC and network operations roles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Entry-Level NOC & Network Operations`,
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
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Script id="intro-check" strategy="beforeInteractive">
          {`try{if(!sessionStorage.getItem("gr-intro-seen")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="play";setTimeout(function(){if(document.documentElement.dataset.intro==="play"){document.documentElement.removeAttribute("data-intro")}},3000);}}catch(e){}`}
        </Script>

        <LinkUpIntro />

        <a
          href="#main"
          className="skip-link fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm border border-sky-300/40 bg-[#05090e] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <div className="pointer-events-none fixed inset-0 -z-20 bg-grid print:hidden" />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-glow print:hidden" />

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
