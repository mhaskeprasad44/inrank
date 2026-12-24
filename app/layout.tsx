import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import RegistrationCursor from "@/components/RegistrationCursor";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import ChristmasOfferPopup from "@/components/ChristmasOfferPopup";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0c0c"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://inranktech.com"),
  title: "Inrank Technologies | Web Development, SEO & Ads in Pune & India",
  description:
    "Inrank Technologies is a performance-first web development, SEO & digital marketing agency in Pune & India. Sub-1.2s websites from ₹11,999, GEO and 4.8x ROAS ads.",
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
  verification: {
    google: "OV4vHry3XgRxPGKhc-ZJ6G6ADfoSzO8su1DP0aXnjGs"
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
    title: "Inrank Technologies | Web Development, SEO & Ads in Pune & India",
    description:
      "Conversion-engineered websites, sub-1.2s Core Web Vitals, Google 3-Pack SEO, GEO and 4.8x average ROAS across Pune & India.",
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
    title: "Inrank Technologies | Web Development, SEO & Ads in Pune & India",
    description:
      "Sub-1.2s websites, SEO, AEO, GEO and 4.8x average ROAS engineered by Prasad Mhaske & team for brands in Pune & India."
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
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WLZ75BS8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WLZ75BS8');`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1PH0J0ZGNS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-1PH0J0ZGNS');`}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "z3pquyiiy2");`}
        </Script>
        <Script
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalOrgSchema) }}
        />
        <RegistrationCursor />
        {children}
        <FloatingContactButtons />
        <ChristmasOfferPopup />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
