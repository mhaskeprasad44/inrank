import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { PUNE_MARKETING_DATA } from "@/lib/punePagesData";

const CANONICAL = "https://inranktech.com/digital-marketing-agency-in-pune";

export const metadata: Metadata = {
  title: PUNE_MARKETING_DATA.title,
  description: PUNE_MARKETING_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: PUNE_MARKETING_DATA.title,
    description: PUNE_MARKETING_DATA.desc,
    images: [{ url: "/images/service-geo-seo-agency.jpg", alt: PUNE_MARKETING_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: PUNE_MARKETING_DATA.title,
    description: PUNE_MARKETING_DATA.desc,
    images: ["/images/service-geo-seo-agency.jpg"]
  }
};

export default function DigitalMarketingPunePage() {
  return (
    <PuneHubTemplate
      data={PUNE_MARKETING_DATA}
      kicker="BEST DIGITAL MARKETING AGENCY IN PUNE"
      heroImg="/images/service-geo-seo-agency.jpg"
      siblingHref="/website-design-company-in-pune"
      siblingLabel="Web Designing Company in Pune"
      secondaryHref="/digital-marketing-agency-in-india"
      secondaryLabel="Digital Marketing India"
    />
  );
}
