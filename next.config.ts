import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true
  },
  async headers() {
    return [
      {
        source: "/(llms\\.txt|llms-full\\.txt)",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "X-Robots-Tag", value: "all" },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" }
        ]
      }
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.inranktech.com" }],
        destination: "https://inranktech.com/:path*",
        permanent: true
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/pricing.html", destination: "/pricing", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/our-work.html", destination: "/work", permanent: true },
      { source: "/our-work", destination: "/work", permanent: true },
      { source: "/case-studies.html", destination: "/work", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/portfolio.html", destination: "/work", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/hostinger-partner.html", destination: "/hostinger-partner", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms-and-conditions.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms-and-conditions", destination: "/privacy-policy", permanent: true },
      {
        source: "/website-design-company-in-pune.html",
        destination: "/website-design-company-in-pune",
        permanent: true
      },
      {
        source: "/digital-marketing-agency-in-pune.html",
        destination: "/digital-marketing-agency-in-pune",
        permanent: true
      },
      {
        source: "/seo-services-pune.html",
        destination: "/seo-services-pune",
        permanent: true
      },
      {
        source: "/services/seo-company-pune",
        destination: "/services/seo-services",
        permanent: true
      },
      {
        source: "/services/seo-company-pune.html",
        destination: "/services/seo-services",
        permanent: true
      },
      {
        source: "/seo-company-in-pune.html",
        destination: "/seo-company-in-pune",
        permanent: true
      },
      { source: "/services/:slug.html", destination: "/services/:slug", permanent: true },
      { source: "/blog/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/our-work/:slug.html", destination: "/work/:slug", permanent: true },
      { source: "/our-work/:slug", destination: "/work/:slug", permanent: true },
      { source: "/case-studies/:slug.html", destination: "/work/:slug", permanent: true },
      { source: "/case-studies/:slug", destination: "/work/:slug", permanent: true }
    ];
  }
};

export default nextConfig;
