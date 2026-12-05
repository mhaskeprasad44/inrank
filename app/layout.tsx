import type { Metadata } from "next";
import { Archivo, Anton, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import RegistrationCursor from "@/components/RegistrationCursor";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap"
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap"
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex-mono",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://inranktech.com"),
  title: "Inrank Technologies | Websites, SEO, GEO & Performance Ads in Pune",
  description:
    "Inrank Technologies is a performance-first digital growth & web engineering partner in Baner, Pune. Sub-1.2s websites, SEO, AEO, GEO and 4.8x ROAS Google & Meta Ads.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  alternates: {
    canonical: "https://inranktech.com/"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png"
  },
  openGraph: {
    type: "website",
    url: "https://inranktech.com/",
    title: "Inrank Technologies | Websites, SEO, GEO & Performance Ads in Pune",
    description:
      "Conversion-engineered websites, sub-1.2s Core Web Vitals, Google 3-Pack SEO, GEO and 4.8x average ROAS in Baner, Pune.",
    siteName: "Inrank Technologies",
    locale: "en_IN",
    images: [
      {
        url: "https://inranktech.com/img/logo.png",
        width: 1200,
        height: 630,
        alt: "Inrank Technologies: Performance Growth Studio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Inrank Technologies | Websites, SEO, GEO & Performance Ads in Pune",
    description:
      "Sub-1.2s websites, SEO, AEO, GEO and 4.8x average ROAS engineered by Prasad Mhaske & team in Baner, Pune."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${anton.variable} ${plexMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <RegistrationCursor />
        {children}
      </body>
    </html>
  );
}
