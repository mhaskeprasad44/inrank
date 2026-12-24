import type { Metadata } from "next";
import PuneHubTemplate from "@/components/PuneHubTemplate";
import { PUNE_SEO_SERVICES_DATA } from "@/lib/punePagesData";

const CANONICAL = "https://inranktech.com/seo-services-pune";

export const metadata: Metadata = {
  title: PUNE_SEO_SERVICES_DATA.title,
  description: PUNE_SEO_SERVICES_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: PUNE_SEO_SERVICES_DATA.title,
    description: PUNE_SEO_SERVICES_DATA.desc,
    url: CANONICAL,
    siteName: "Inrank Technologies",
    type: "website",
    images: [{ url: "https://inranktech.com/images/pune-tech-hub.jpg" }]
  },
  twitter: {
    card: "summary_large_image",
    title: PUNE_SEO_SERVICES_DATA.title,
    description: PUNE_SEO_SERVICES_DATA.desc
  }
};

export default function SeoServicesPunePage() {
  return (
    <PuneHubTemplate
      data={PUNE_SEO_SERVICES_DATA}
      kicker="AI SEARCH (GEO) & MAPS 3-PACK PUNE"
      heroImg="/images/pune-tech-hub.jpg"
      siblingHref="/seo-company-in-pune"
      siblingLabel="Best SEO Company in Pune"
      secondaryHref="/seo-agency-in-india"
      secondaryLabel="SEO Agency in India"
    />
  );
}
