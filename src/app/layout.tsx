import type { Metadata } from "next";
import { Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";

import "./globals.css";
import React from "react";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.wezzcoetzee.com"),
  title: {
    default: "Wesley Coetzee | Tech Lead | Principal Software Engineer",
    template: "%s | Wesley Coetzee"
  },
  description: "Tech Lead at IDEXX and former Principal Software Engineer at Eneco, with twelve years building distributed, event-driven systems in Azure and AWS. Led Eneco's Virtual Power Plant and cut battery onboarding from six months to two weeks.",
  keywords: ["Wesley Coetzee", "Software Engineer", "Engineering Manager", "Principal Engineer", "Technical Lead", "Azure", "AWS", "C#", "TypeScript", "Go", "Kafka", "Software Development", "Auckland", "New Zealand"],
  authors: [{ name: "Wesley Coetzee" }],
  creator: "Wesley Coetzee",
  openGraph: {
    type: "website",
    locale: "en_NZ",
    url: "https://cv.wezzcoetzee.com",
    title: "Wesley Coetzee | Tech Lead | Principal Software Engineer",
    description: "Tech Lead at IDEXX and former Principal Software Engineer at Eneco, with twelve years building distributed, event-driven systems in Azure and AWS. Led Eneco's Virtual Power Plant and cut battery onboarding from six months to two weeks.",
    siteName: "Wesley Coetzee - Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wesley Coetzee | Tech Lead | Principal Software Engineer",
    description: "Tech Lead at IDEXX and former Principal Software Engineer at Eneco, building distributed systems for twelve years.",
    creator: "@wezzcoetzee",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

// Serif sets everything you read (profile, bullets); mono sets the detail
// (dates, location, stack). See DESIGN.md, "The Engineer's Letter".
const serif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-NZ"
      className={`${inter.className} ${serif.variable} ${mono.variable}`}
    >
      <Script
        strategy="lazyOnload"
        src="https://www.googletagmanager.com/gtag/js?id=G-NKFR382DBD"
      />
      <Script strategy="lazyOnload" id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
 
          gtag('config', 'G-NKFR382DBD');
        `}
      </Script>
      <body>{children}</body>
    </html>
  );
}
