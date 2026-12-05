import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { PUNE_SEO_DATA } from "@/lib/punePagesData";

const CANONICAL = "https://inranktech.com/seo-company-in-pune";

export const metadata: Metadata = {
  title: PUNE_SEO_DATA.title,
  description: PUNE_SEO_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: PUNE_SEO_DATA.title,
    description: PUNE_SEO_DATA.desc,
    images: [{ url: "/images/pune-tech-hub.jpg", alt: PUNE_SEO_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: PUNE_SEO_DATA.title,
    description: PUNE_SEO_DATA.desc,
    images: ["/images/pune-tech-hub.jpg"]
  }
};

export default function SeoCompanyPunePage() {
  return (
    <PuneHubTemplate
      data={PUNE_SEO_DATA}
      kicker="SEO COMPANY IN PUNE"
      heroImg="/images/pune-tech-hub.jpg"
      siblingHref="/digital-marketing-agency-in-pune"
      siblingLabel="Digital Marketing Agency in Pune"
    />
  );
}
