import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { INDIA_SEO_DATA } from "@/lib/indiaPagesData";

const CANONICAL = "https://inranktech.com/seo-agency-in-india";

export const metadata: Metadata = {
  title: INDIA_SEO_DATA.title,
  description: INDIA_SEO_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: INDIA_SEO_DATA.title,
    description: INDIA_SEO_DATA.desc,
    images: [{ url: "/images/pune-tech-hub.jpg", alt: INDIA_SEO_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: INDIA_SEO_DATA.title,
    description: INDIA_SEO_DATA.desc,
    images: ["/images/pune-tech-hub.jpg"]
  }
};

export default function SeoAgencyIndiaPage() {
  return (
    <PuneHubTemplate
      data={INDIA_SEO_DATA}
      kicker="BEST SEO AGENCY IN INDIA"
      heroImg="/images/pune-tech-hub.jpg"
      siblingHref="/seo-company-in-pune"
      siblingLabel="SEO Company in Pune"
      secondaryHref="/digital-marketing-agency-in-india"
      secondaryLabel="Digital Marketing India"
      scope="india"
    />
  );
}
