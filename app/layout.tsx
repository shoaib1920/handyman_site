import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { business } from "@/config/business";
import { JsonLd } from "@/components/JsonLd";
import { Loader } from "@/components/Loader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { CursorToolbox } from "@/components/CursorToolbox";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Magnetic } from "@/components/Magnetic";
import { NavFlag } from "@/components/NavFlag";

const display = Big_Shoulders({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800", "900"], display: "swap" });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["500", "700"], display: "swap" });

const title = `${business.name} | Handyman in ${business.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: title, template: `%s | ${business.name}` },
  description: business.description,
  openGraph: { title, description: business.description, type: "website", siteName: business.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: business.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: business.colors.ink, width: "device-width", initialScale: 1 };

const themeVars = {
  "--c-primary": business.colors.primary,
  "--c-accent": business.colors.accent,
  "--c-ink": business.colors.ink,
  "--c-paper": business.colors.paper,
} as React.CSSProperties;

// Runs before paint: marks repeat visitors so the loader is skipped.
const seenScript = `try{if(localStorage.getItem('nh-seen'))document.documentElement.setAttribute('data-seen','1');else localStorage.setItem('nh-seen','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable} ${mono.variable}`} style={themeVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <noscript>
          <style>{`.draw{stroke-dashoffset:0}.pre{opacity:1}.rw>span{transform:none}.rise,.hero-rise{opacity:1;transform:none}.loader{display:none}.tool-wrap{visibility:visible!important}.wipe>.wipe-fill{transform:none}.bp{stroke-dashoffset:0!important;opacity:1!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only z-[100] rounded bg-accent px-4 py-2 font-mono text-sm font-bold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <Loader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <CursorToolbox />
        <NavFlag />
        <ScrollProgress />
        <Magnetic />
        <JsonLd />
      </body>
    </html>
  );
}

