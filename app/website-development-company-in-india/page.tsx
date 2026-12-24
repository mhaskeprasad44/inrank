import type { Metadata } from "next";
import React from "react";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { INDIA_WEB_DEV_DATA } from "@/lib/indiaPagesData";

const CANONICAL = "https://inranktech.com/website-development-company-in-india";

export const metadata: Metadata = {
  title: INDIA_WEB_DEV_DATA.title,
  description: INDIA_WEB_DEV_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: INDIA_WEB_DEV_DATA.title,
    description: INDIA_WEB_DEV_DATA.desc,
    images: [{ url: "/images/service-website-development.jpg", alt: INDIA_WEB_DEV_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: INDIA_WEB_DEV_DATA.title,
    description: INDIA_WEB_DEV_DATA.desc,
    images: ["/images/service-website-development.jpg"]
  }
};

export default function WebsiteDevelopmentIndiaPage() {
  return (
    <PuneHubTemplate
      data={INDIA_WEB_DEV_DATA}
      kicker="BEST WEB DEVELOPMENT COMPANY IN INDIA"
      heroImg="/images/service-website-development.jpg"
      siblingHref="/website-design-company-in-pune"
      siblingLabel="Website Design Company in Pune"
      secondaryHref="/global-outsourcing-partnerships"
      secondaryLabel="Global Outsourcing Pods"
      scope="india"
    />
  );
}
