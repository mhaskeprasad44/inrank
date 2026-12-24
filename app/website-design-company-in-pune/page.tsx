import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { PUNE_WEB_DESIGN_DATA } from "@/lib/punePagesData";

const CANONICAL = "https://inranktech.com/website-design-company-in-pune";

export const metadata: Metadata = {
  title: PUNE_WEB_DESIGN_DATA.title,
  description: PUNE_WEB_DESIGN_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: PUNE_WEB_DESIGN_DATA.title,
    description: PUNE_WEB_DESIGN_DATA.desc,
    images: [{ url: "/images/service-website-development.jpg", alt: PUNE_WEB_DESIGN_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: PUNE_WEB_DESIGN_DATA.title,
    description: PUNE_WEB_DESIGN_DATA.desc,
    images: ["/images/service-website-development.jpg"]
  }
};

export default function WebsiteDesignPunePage() {
  return (
    <PuneHubTemplate
      data={PUNE_WEB_DESIGN_DATA}
      kicker="BEST WEBSITE DESIGN COMPANY IN PUNE"
      heroImg="/images/service-website-development.jpg"
      siblingHref="/digital-marketing-agency-in-pune"
      siblingLabel="Digital Marketing Agency in Pune"
      secondaryHref="/website-development-company-in-india"
      secondaryLabel="Web Dev Company India"
    />
  );
}
