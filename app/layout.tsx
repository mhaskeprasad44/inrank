import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegistrationCursor from "@/components/RegistrationCursor";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import CookieConsentBanner from "@/components/CookieConsentBanner";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141414"
};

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
  const globalOrgSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://inranktech.com/#organization",
        name: "Inrank Technologies Pvt Ltd",
        url: "https://inranktech.com/",
        logo: "https://inranktech.com/img/logo.png",
        email: "contact@inranktech.com",
        telephone: "+91-87888-23182",
        founder: {
          "@type": "Person",
          name: "Prasad Mhaske"
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner Gaon, Baner",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411045",
          addressCountry: "IN"
        },
        areaServed: [
          { "@type": "City", name: "Pune" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United Arab Emirates" }
        ],
        sameAs: [
          "https://www.linkedin.com/company/inrank-technologies/",
          "https://www.instagram.com/inranktech/",
          "https://www.facebook.com/profile.php?id=61590051255129"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://inranktech.com/#website",
        url: "https://inranktech.com/",
        name: "Inrank Technologies",
        publisher: { "@id": "https://inranktech.com/#organization" }
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,500;1,600;1,700;1,900&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,700;1,400;1,500;1,700&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalOrgSchema) }}
        />
        <RegistrationCursor />
        {children}
        <FloatingContactButtons />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
