import type { Metadata } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import ScrollReveal from "./components/ScrollReveal";

const bricolage = Archivo({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Change this when you move to a custom domain or a different host
const siteUrl = "https://portfolio-nine-ruddy-32.vercel.app";

// PLACEHOLDER: rewrite this description in your own words
const description = "Portfolio of Elijah Opeyemi, UI/UX designer.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elijah Opeyemi — Portfolio",
    template: "%s — Elijah Opeyemi",
  },
  description,
  openGraph: {
    title: "Elijah Opeyemi — Portfolio",
    description,
    url: siteUrl,
    siteName: "Elijah Opeyemi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elijah Opeyemi — Portfolio",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
            <body className="antialiased">
        {/* Hidden until focused: lets keyboard users jump past the menu */}
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-6 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-background"
        >
          Skip to content
        </a>
        <PageTransition />
        <ScrollReveal />
        <Header />
        <CustomCursor />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
      </body>
    </html>
  );
}