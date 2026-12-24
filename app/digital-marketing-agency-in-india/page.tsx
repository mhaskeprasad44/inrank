import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { INDIA_MARKETING_DATA } from "@/lib/indiaPagesData";

const CANONICAL = "https://inranktech.com/digital-marketing-agency-in-india";

export const metadata: Metadata = {
  title: INDIA_MARKETING_DATA.title,
  description: INDIA_MARKETING_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: INDIA_MARKETING_DATA.title,
    description: INDIA_MARKETING_DATA.desc,
    images: [{ url: "/images/service-geo-seo-agency.jpg", alt: INDIA_MARKETING_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: INDIA_MARKETING_DATA.title,
    description: INDIA_MARKETING_DATA.desc,
    images: ["/images/service-geo-seo-agency.jpg"]
  }
};

export default function DigitalMarketingIndiaPage() {
  return (
    <PuneHubTemplate
      data={INDIA_MARKETING_DATA}
      kicker="BEST DIGITAL MARKETING AGENCY IN INDIA"
      heroImg="/images/service-geo-seo-agency.jpg"
      siblingHref="/digital-marketing-agency-in-pune"
      siblingLabel="Digital Marketing Agency in Pune"
      secondaryHref="/seo-agency-in-india"
      secondaryLabel="SEO Agency in India"
      scope="india"
    />
  );
}
